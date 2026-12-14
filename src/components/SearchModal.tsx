import { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowRight, Crown, BookOpen, LayoutGrid, MapPin, User, Landmark } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSanityKings } from "@/hooks/useSanityKings";
import { BLOG_POSTS } from "@/data/blogPosts";
import { TOWNS as TOWN_DATA } from "@/data/towns";
import { PEOPLE, personHref, categoryLabel } from "@/data/people";
import { PLACES } from "@/data/places";
import { SECTIONS } from "@/lib/sitemap";

interface SearchResult {
  type: "oba" | "town" | "post" | "page" | "person" | "place";
  title: string;
  subtitle: string;
  href: string;
  /** Extra text that is searched but not shown. */
  terms?: string;
}

const PAGES: SearchResult[] = [
  { type: "page", title: "Home", subtitle: "Ijebu-Igbo Heritage", href: "/" },
  { type: "page", title: "Contribute to Heritage", subtitle: "Send photographs, documents, stories and corrections", href: "/contribute" },
  ...SECTIONS.flatMap((s) => [
    { type: "page" as const, title: s.title, subtitle: s.tagline, href: s.path, terms: s.intro },
    ...(s.pages ?? [])
      .filter((p) => !p.redirect)
      .map((p) => ({ type: "page" as const, title: p.title, subtitle: `${s.title}${p.note ? ` · ${p.note}` : ""}`, href: p.path, terms: p.intro })),
  ]),
];

const TOWNS: SearchResult[] = TOWN_DATA.map((t) => ({
  type: "town",
  title: t.name,
  subtitle: `${t.numeral} · ${t.oba.title} · ${t.tagline}`,
  href: t.slug,
  terms: `${t.oba.shortName} ${t.history}`,
}));

const PEOPLE_RESULTS: SearchResult[] = PEOPLE.map((p) => ({
  type: p.categories.includes("traditional-rulers") ? "oba" : "person",
  title: p.name,
  subtitle: `${p.role} · ${p.town}`,
  href: personHref(p),
  terms: `${p.summary} ${p.categories.map(categoryLabel).join(" ")}`,
}));

const PLACE_RESULTS: SearchResult[] = PLACES.map((p) => ({
  type: "place",
  title: p.name,
  subtitle: `${p.category} · ${p.town}`,
  href: p.article ? `/library/${p.article}` : p.href,
  terms: p.description,
}));

const TYPE_META: Record<string, { label: string; icon: React.ElementType; color: string }> = {
  oba:    { label: "Royalty", icon: Crown,      color: "text-gold-ink" },
  person: { label: "Person",  icon: User,       color: "text-gold-ink" },
  town:   { label: "Town",    icon: MapPin,     color: "text-gold-ink" },
  place:  { label: "Place",   icon: Landmark,   color: "text-gold-ink" },
  post:   { label: "Article", icon: BookOpen,   color: "text-gold-ink" },
  page:   { label: "Page",    icon: LayoutGrid, color: "text-gold-ink" },
};

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function match(query: string, ...fields: string[]): boolean {
  const q = query.toLowerCase();
  return fields.some((f) => f?.toLowerCase().includes(q));
}

export default function SearchModal({ open, onOpenChange }: Props) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const navigate = useNavigate();
  const { data: KINGS = [] } = useSanityKings();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      setQuery("");
      setActiveIndex(-1);
    }
  }, [open]);

  // Reset active index when results change
  useEffect(() => { setActiveIndex(-1); }, [query]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        onOpenChange(true);
      }
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onOpenChange]);

  const results = useMemo<SearchResult[]>(() => {
    if (!query.trim()) return [];

    const q = query.trim();
    const found: SearchResult[] = [];

    const seen = new Set<string>();
    const add = (r: SearchResult) => {
      if (seen.has(r.href)) return;
      seen.add(r.href);
      found.push(r);
    };
    const test = (r: SearchResult) => match(q, r.title, r.subtitle, r.terms ?? "");

    PEOPLE_RESULTS.filter(test).forEach(add);
    KINGS.forEach((k) => {
      if (match(q, k.name, k.fullTitle ?? "", k.hometown ?? ""))
        add({ type: "oba", title: k.name, subtitle: k.fullTitle ?? k.hometown ?? "", href: `/royal/orimolusi/${k.slug}` });
    });
    TOWNS.filter(test).forEach(add);
    PLACE_RESULTS.filter(test).forEach(add);
    PAGES.filter(test).forEach(add);
    BLOG_POSTS.forEach((p) => {
      if (match(q, p.title, p.excerpt, p.category, p.keyword)) add({ type: "post", title: p.title, subtitle: p.category, href: `/library/${p.slug}` });
    });

    const lq = q.toLowerCase();
    const score = (r: SearchResult) => {
      const t = r.title.toLowerCase();
      return t === lq ? 0 : t.startsWith(lq) ? 1 : t.includes(lq) ? 2 : 3;
    };
    return found
      .map((r, i) => ({ r, i, s: score(r) }))
      .sort((a, b) => a.s - b.s || a.i - b.i)
      .map((x) => x.r)
      .slice(0, 20);
  }, [query, KINGS]);

  const handleSelect = (href: string) => {
    navigate(href);
    onOpenChange(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.min(activeIndex + 1, results.length - 1);
      setActiveIndex(next);
      listRef.current?.children[next]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = Math.max(activeIndex - 1, 0);
      setActiveIndex(prev);
      listRef.current?.children[prev]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && activeIndex >= 0) {
      e.preventDefault();
      handleSelect(results[activeIndex].href);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/50 z-[75]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onOpenChange(false)}
          />

          <div className="fixed inset-0 z-[76] flex items-start justify-center pt-[12vh] px-4 pointer-events-none">
            <motion.div
              className="w-full max-w-xl pointer-events-auto"
              initial={{ opacity: 0, scale: 0.95, y: -16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -16 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              {/* Search input */}
              <div className="bg-background rounded-2xl shadow-2xl border border-border overflow-hidden">
                <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border">
                  <Search className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  <input
                    ref={inputRef}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Search people, towns, places, articles…"
                    className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground outline-none text-base"
                    role="combobox"
                    aria-expanded={results.length > 0}
                    aria-autocomplete="list"
                    aria-controls="search-results"
                    aria-activedescendant={activeIndex >= 0 ? `search-result-${activeIndex}` : undefined}
                  />
                  {query && (
                    <button
                      onClick={() => setQuery("")}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <X size={16} />
                    </button>
                  )}
                  <kbd className="hidden sm:flex items-center gap-1 px-2 py-1 bg-muted rounded text-xs text-muted-foreground font-mono">
                    ESC
                  </kbd>
                </div>

                {/* Results */}
                <div className="max-h-[60vh] overflow-y-auto">
                  {!query.trim() && (
                    <div className="px-4 py-8 text-center text-muted-foreground text-sm">
                      Start typing to search across the whole archive
                    </div>
                  )}

                  {query.trim() && results.length === 0 && (
                    <div className="px-4 py-8 text-center text-muted-foreground text-sm">
                      No results for <strong className="text-foreground">"{query}"</strong>
                    </div>
                  )}

                  {results.length > 0 && (
                    <ul id="search-results" ref={listRef} className="py-2" role="listbox">
                      {results.map((r, i) => {
                        const meta = TYPE_META[r.type];
                        const Icon = meta.icon;
                        const isActive = i === activeIndex;
                        return (
                          <li key={i} id={`search-result-${i}`} role="option" aria-selected={isActive}>
                            <button
                              onClick={() => handleSelect(r.href)}
                              className={`w-full flex items-center gap-3 px-4 py-3 transition-colors text-left group ${isActive ? "bg-muted" : "hover:bg-muted/60 active:bg-muted"}`}
                            >
                              <span className={`flex-shrink-0 ${meta.color}`}>
                                <Icon size={16} />
                              </span>
                              <span className="flex-1 min-w-0">
                                <span className="block text-sm font-medium text-foreground truncate">
                                  {r.title}
                                </span>
                                <span className="block text-xs text-muted-foreground truncate">
                                  {r.subtitle}
                                </span>
                              </span>
                              <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full flex-shrink-0">
                                {meta.label}
                              </span>
                              <ArrowRight
                                size={14}
                                className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                              />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>

                {/* Footer hint */}
                <div className="px-4 py-2.5 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                  <span>Press <kbd className="px-1 py-0.5 bg-muted rounded font-mono">⌘K</kbd> anytime to search</span>
                  <span>{results.length > 0 ? `${results.length} result${results.length !== 1 ? "s" : ""}` : ""}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
