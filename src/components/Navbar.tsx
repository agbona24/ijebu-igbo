import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, Moon, Search, Sun, X } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import SearchModal from "@/components/SearchModal";
import { useLang } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { TOWNS } from "@/data/towns";
import { PAGES, SECTIONS } from "@/lib/sitemap";
import InstallApp from "@/components/InstallApp";
import { OPEN_SEARCH } from "@/lib/events";

type SubLink = { label: string; href: string; note?: string };
type NavItem = {
  key: string;
  label: string;
  href: string;
  match: (path: string) => boolean;
  /** Dropdown on desktop, nested list in the mobile menu. */
  children: SubLink[];
  feature?: { title: string; body: string; image: string; position?: string };
  /** Listed only in the mobile menu (the brand is the desktop link). */
  mobileOnly?: boolean;
};

const PEOPLE_LINKS: SubLink[] = [
  { label: "Heroes & Legends", href: "/people/heroes", note: "Founders and pioneers" },
  { label: "Politicians", href: "/people/politicians", note: "Public service, factual and non-partisan" },
  { label: "Notable People", href: "/people", note: "The full directory" },
  { label: "Leaders", href: "/people/community-leaders", note: "Community and civic leaders" },
  { label: "Women of Impact", href: "/people/women-of-impact", note: "Women who shaped the towns" },
  { label: "Achievers", href: "/people/youth-achievers", note: "The next generation" },
];

const img = (key: string) => SECTIONS.find((s) => s.key === key)?.image ?? "";
const page = (path: string, label?: string, note?: string): SubLink => {
  const p = PAGES.find((x) => x.path === path);
  return { label: label ?? p?.title ?? path, href: path, note: note ?? p?.note };
};
const startsWith = (...prefixes: string[]) => (p: string) => prefixes.some((x) => p === x || p.startsWith(`${x}/`));

/**
 * Header menus. Eight destinations; each maps onto pages defined in
 * src/config/sitemap.json. "Home" is the brand link on desktop and a list item
 * in the mobile menu.
 */
export const NAV_LINKS: NavItem[] = [
  {
    key: "home",
    label: "Home",
    href: "/",
    match: (p) => p === "/",
    children: [],
    mobileOnly: true,
  },
  {
    key: "kingdom",
    label: "Our Kingdom",
    href: "/heritage/history",
    match: startsWith("/heritage/history", "/heritage/origins", "/about"),
    children: [
      page("/heritage/history", "History of Ijebu-Igbo", "How a hunters' settlement became a kingdom"),
      page("/heritage/origins", "Origins & Ancestry"),
      page("/about/mission", "Mission & Vision"),
      page("/about/editorial-policy"),
      page("/about/contributors"),
    ],
    feature: { title: "Our Kingdom", body: "Who the people of Ijebu-Igbo are, where they came from, and how the kingdom came to be.", image: img("about") },
  },
  {
    key: "towns",
    label: "Seven Towns",
    href: "/explore/towns",
    match: startsWith("/explore/towns", "/towns"),
    children: [],
  },
  {
    key: "royal",
    label: "Royal Institution",
    href: "/royal",
    match: startsWith("/royal"),
    children: [
      { label: "Overview", href: "/royal", note: "The Orimolusi and the seven Town Obas" },
      page("/royal/orimolusi"),
      page("/royal/obas"),
      page("/royal/chiefs"),
      page("/royal/institutions"),
      page("/royal/history"),
    ],
    feature: { title: "The Royal Institution", body: "The Orimolusi, the seven Town Obas and the chiefs who serve them.", image: img("royal"), position: "50% 15%" },
  },
  {
    key: "people",
    label: "People",
    href: "/people",
    match: startsWith("/people"),
    children: PEOPLE_LINKS,
    feature: { title: "People", body: "Heroes, rulers, leaders, professionals and cultural contributors.", image: img("people"), position: "50% 30%" },
  },
  {
    key: "culture",
    label: "Culture & Heritage",
    href: "/heritage/culture",
    match: startsWith("/heritage/culture", "/heritage/festivals", "/heritage/food", "/heritage/language", "/heritage/music-and-dance", "/heritage/attire", "/heritage/arts-and-crafts", "/heritage/customs", "/events", "/heritage"),
    children: [
      page("/heritage/culture"),
      page("/heritage/festivals"),
      page("/heritage/customs"),
      page("/heritage/food"),
      page("/heritage/language"),
      page("/heritage/music-and-dance"),
      page("/heritage/attire"),
      page("/heritage/arts-and-crafts"),
    ],
    feature: { title: "Culture & Heritage", body: "Festivals, customs, food, language, music and dress.", image: img("heritage") },
  },
  {
    key: "archive",
    label: "History & Archive",
    href: "/heritage/timeline",
    match: startsWith("/heritage/timeline", "/gallery", "/videos", "/documentaries", "/library", "/news", "/stories"),
    children: [
      page("/heritage/timeline"),
      page("/gallery", "Photo Gallery", "Photographs, films and landmarks"),
      page("/videos"),
      page("/library/archives"),
      page("/library/documents"),
      page("/library/oral-history"),
      page("/library/books"),
      page("/library", "The Library", "Articles and research"),
    ],
    feature: { title: "History & Archive", body: "A catalogued, searchable record of photographs, documents, films and oral histories.", image: img("library") },
  },
  {
    key: "explore",
    label: "Explore",
    href: "/explore",
    match: startsWith("/explore", "/discover"),
    children: [
      { label: "Overview", href: "/explore", note: "Find your way around the kingdom" },
      page("/explore/places"),
      page("/explore/communities"),
      page("/explore/tourism"),
      page("/explore/map"),
      page("/discover/businesses"),
    ],
    feature: { title: "Explore", body: "Places, communities, tourism and the practical side of a visit.", image: img("explore") },
  },
];

const DESKTOP_LINKS = NAV_LINKS.filter((l) => !l.mobileOnly);

const SECONDARY_LINKS = [
  { label: "Contact", href: "/contact" },
  { label: "Editorial policy", href: "/about/editorial-policy" },
];

/**
 * Sticky navigation.
 * - `overlay`: transparent over a dark hero until the page scrolls.
 * - After scrolling it settles into a solid royal-black bar with a gold hairline.
 */
export default function Navbar({ overlay = false }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { lang, setLang } = useLang();
  const { theme, toggle: toggleTheme } = useTheme();
  const [expanded, setExpanded] = useState<string | null>(null);
  const { pathname } = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => setOpen(false), [pathname]);
  // Open the mobile menu on the section the visitor is in.
  useEffect(() => {
    if (open) setExpanded(NAV_LINKS.find((l) => !l.mobileOnly && l.match(pathname))?.label ?? null);
  }, [open, pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The phone tab bar opens the same search.
  useEffect(() => {
    const onSearch = () => setSearchOpen(true);
    window.addEventListener(OPEN_SEARCH, onSearch);
    return () => window.removeEventListener(OPEN_SEARCH, onSearch);
  }, []);

  // Lock scroll, move focus into the menu, close on Escape, restore focus on close.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => firstLinkRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const button = menuButtonRef.current;
    return () => {
      document.body.style.overflow = "";
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      button?.focus();
    };
  }, [open]);

  const solid = !overlay || scrolled || open;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-royal"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "site-header fixed inset-x-0 top-0 z-[70] safe-area-top transition-[background-color,border-color,backdrop-filter] duration-500 ease-weighted",
          solid
            ? "bg-royal/95 backdrop-blur-md border-b border-[hsl(var(--gold)/0.22)]"
            : "bg-gradient-to-b from-black/50 to-transparent border-b border-transparent",
        )}
      >
        <div
          className={cn(
            "container-main flex items-center justify-between gap-6 max-[359px]:gap-1 transition-[height] duration-500 ease-weighted",
            solid && scrolled ? "h-16" : "h-16 md:h-20",
          )}
        >
          {/* Brand */}
          <Link to="/" className="group flex min-h-11 items-center gap-2.5 shrink-0 max-[359px]:gap-2" aria-label="Ijebu-Igbo Heritage — home">
            <img src="/images/brand/logo-216.webp" alt="" width={60} height={56} className="h-[52px] w-auto md:h-14" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.2rem] font-semibold text-[hsl(var(--ivory))] tracking-wide">Ijebu-Igbo</span>
              <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.34em] text-gold-light">Heritage</span>
            </span>
          </Link>

          {/* Desktop links */}
          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-3 2xl:gap-7">
              {DESKTOP_LINKS.map((l, idx) => {
                const active = l.match(pathname);
                return (
                  <li
                    key={l.href}
                    className="group relative"
                    onKeyDown={(e) => {
                      if (e.key === "Escape") (document.activeElement as HTMLElement | null)?.blur();
                    }}
                  >
                    <Link
                      to={l.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative flex items-center gap-1 whitespace-nowrap py-5 text-[12.5px] font-medium tracking-wide transition-colors 2xl:text-[13px]",
                        active ? "text-[hsl(var(--ivory))]" : "text-white/70 hover:text-white",
                      )}
                    >
                      {l.label}
                      {(l.children.length > 0 || l.key === "towns") && (
                        <ChevronDown size={13} className="opacity-60 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden />
                      )}
                      <span
                        className={cn(
                          "absolute bottom-4 left-0 h-px bg-accent transition-all duration-500 ease-weighted",
                          active ? "w-full" : "w-0 group-hover:w-full",
                        )}
                        aria-hidden
                      />
                    </Link>
                    {l.key === "towns" ? <ExplorePanel item={l} /> : l.children.length > 0 ? <MegaPanel item={l} align={idx < 2 ? "left" : idx >= DESKTOP_LINKS.length - 3 ? "right" : "center"} /> : null}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 max-[359px]:gap-0 sm:gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "yo" : "en")}
              className="hidden sm:flex xl:hidden 2xl:flex tap-target text-[11px] font-semibold tracking-[0.18em] text-white/70 hover:text-white"
              aria-label={lang === "en" ? "Switch language to Yoruba" : "Switch language to English"}
            >
              <span className={lang === "en" ? "text-white" : "opacity-50"}>EN</span>
              <span className="mx-1.5 opacity-30">/</span>
              <span className={lang === "yo" ? "text-white" : "opacity-50"}>YO</span>
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="tap-target text-white/75 transition-colors hover:text-white"
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              title={theme === "dark" ? "Light theme" : "Dark theme"}
            >
              {theme === "dark" ? <Sun size={18} strokeWidth={1.6} /> : <Moon size={18} strokeWidth={1.6} />}
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="tap-target hidden text-white/75 transition-colors hover:text-white md:flex"
              aria-label="Search the archive"
            >
              <Search size={19} strokeWidth={1.6} />
            </button>
            <Link
              to="/contribute"
              className={cn(
                "hidden md:inline-flex items-center gap-2 ml-1 h-10 px-3.5 border text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors",
                pathname === "/contribute"
                  ? "border-accent bg-accent text-royal"
                  : "border-[hsl(var(--gold)/0.6)] text-gold-light hover:bg-accent hover:text-royal",
                !solid && pathname !== "/contribute" && "bg-royal/70 backdrop-blur-sm",
              )}
            >
              <span className="2xl:hidden">Contribute</span>
              <span className="hidden 2xl:inline">Contribute to Heritage</span> <ArrowUpRight size={13} aria-hidden />
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="xl:hidden tap-target text-white -mr-2"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X size={24} strokeWidth={1.6} /> : <Menu size={24} strokeWidth={1.6} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen menu (mobile & tablet) */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[65] bg-royal grain xl:hidden overflow-y-auto"
          >
            <div className="container-main relative z-10 flex min-h-full flex-col pb-8 pt-20 safe-area-bottom">
              <nav aria-label="Mobile primary">
                <ol className="border-t border-white/10">
                  {NAV_LINKS.map((l, i) => {
                    const active = l.match(pathname);
                    return (
                      <motion.li
                        key={l.href}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 + i * 0.04, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="border-b border-white/10"
                      >
                        <div className="flex items-center">
                          <Link
                            ref={i === 0 ? firstLinkRef : undefined}
                            to={l.href}
                            aria-current={active ? "page" : undefined}
                            className="flex min-h-[48px] flex-1 items-baseline gap-3 py-2.5"
                          >
                            <span className="w-6 text-[11px] font-semibold tabular-nums tracking-[0.2em] text-gold-light">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span
                              className={cn(
                                "font-display text-[1.5rem] leading-none",
                                active ? "italic text-gold-light" : "text-[hsl(var(--ivory))]",
                              )}
                            >
                              {l.label}
                            </span>
                          </Link>
                          {(l.children.length > 0 || l.key === "towns") && (
                            <button
                              type="button"
                              onClick={() => setExpanded((v) => (v === l.label ? null : l.label))}
                              aria-expanded={expanded === l.label}
                              aria-controls={`m-sub-${i}`}
                              aria-label={`${expanded === l.label ? "Hide" : "Show"} ${l.label} pages`}
                              className="flex h-12 w-12 items-center justify-center text-white/70 hover:text-white"
                            >
                              <ChevronDown size={20} className={cn("transition-transform duration-300", expanded === l.label && "rotate-180")} />
                            </button>
                          )}
                        </div>
                        {(l.children.length > 0 || l.key === "towns") && (
                          <AnimatePresence initial={false}>
                            {expanded === l.label && (
                              <motion.ul
                                id={`m-sub-${i}`}
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                className="overflow-hidden pl-9"
                              >
                                {l.children.map((c) => (
                                  <li key={c.href + c.label}>
                                    <Link
                                      to={c.href}
                                      aria-current={pathname === c.href ? "page" : undefined}
                                      className={cn(
                                        "flex min-h-[44px] flex-col justify-center py-1.5 text-[15px]",
                                        pathname === c.href ? "text-gold-light" : "text-white/75 hover:text-white",
                                      )}
                                    >
                                      {c.label}
                                      
                                    </Link>
                                  </li>
                                ))}
                                {l.key === "towns" && (
                                  <li className="mt-1">
                                    <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-light">The seven towns</p>
                                    <ul className="mt-1 grid grid-cols-2 gap-x-4">
                                      {TOWNS.map((t) => (
                                        <li key={t.key}>
                                          <Link
                                            to={t.slug}
                                            aria-current={pathname === t.slug ? "page" : undefined}
                                            className={cn(
                                              "flex min-h-[44px] flex-col justify-center py-1.5 text-[15px]",
                                              pathname === t.slug ? "text-gold-light" : "text-white/75 hover:text-white",
                                            )}
                                          >
                                            {t.name}
                                            <span className="text-[11px] text-white/40">{t.numeral} · {t.oba.title}</span>
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  </li>
                                )}
                                <li aria-hidden className="h-3" />
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        )}
                      </motion.li>
                    );
                  })}
                </ol>
              </nav>

              <div className="mt-4 flex flex-wrap gap-x-6">
                {SECONDARY_LINKS.map((l) => (
                  <Link key={l.href} to={l.href} className="text-sm inline-flex min-h-[44px] items-center text-white/70 hover:text-white">
                    {l.label}
                  </Link>
                ))}
              </div>

              <div className="mt-auto pt-6 grid gap-3">
                <Link to="/contribute" className="btn-primary w-full">
                  Contribute to Heritage <ArrowUpRight size={14} aria-hidden />
                </Link>
                <InstallApp className="btn-outline-light w-full" />
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setLang(lang === "en" ? "yo" : "en")}
                    className="btn-outline-light w-full !px-3"
                  >
                    {lang === "en" ? "English" : "Yorùbá"}
                  </button>
                  <button type="button" onClick={toggleTheme} className="btn-outline-light w-full !px-3" aria-pressed={theme === "dark"}>
                    {theme === "dark" ? <Sun size={15} aria-hidden /> : <Moon size={15} aria-hidden />}
                    {theme === "dark" ? "Light" : "Dark"} theme
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchModal open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}

const PANEL_BASE = cn(
  "invisible absolute top-full z-50 translate-y-2 pt-1 opacity-0 transition-all duration-300 ease-weighted",
  "group-hover:visible group-hover:translate-y-0 group-hover:opacity-100",
  "group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100",
);
const ALIGN = { left: "-left-6", center: "left-1/2 -translate-x-1/2", right: "-right-6" } as const;

function PanelLinks({ links, cols = 1 }: { links: SubLink[]; cols?: 1 | 2 }) {
  return (
    <ul className={cn("p-3", cols === 2 && "grid grid-cols-2")}>
      {links.map((c, i) => (
        <li key={c.href + c.label} className={cn(i === 0 && c.label === "Overview" && cols === 2 && "col-span-2")}>
          <Link to={c.href} className="block px-3 py-2.5 transition-colors hover:bg-white/5">
            <span className="block font-display text-[1.05rem] leading-tight text-ivory">{c.label}</span>
            {c.note && <span className="mt-0.5 block text-[11px] text-white/50">{c.note}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Feature({ feature }: { feature: NonNullable<NavItem["feature"]> }) {
  return (
    <div className="relative w-[210px] shrink-0 overflow-hidden">
      <img
        src={feature.image}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: feature.position }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-royal via-royal/75 to-royal/10" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <p className="font-display text-xl text-ivory">{feature.title}</p>
        <p className="mt-1 line-clamp-4 text-xs leading-relaxed text-white/65">{feature.body}</p>
      </div>
    </div>
  );
}

/** Desktop dropdown: opens on hover and on keyboard focus within the item. */
function MegaPanel({ item, align }: { item: NavItem; align: keyof typeof ALIGN }) {
  const two = item.children.length > 5;
  return (
    <div className={cn(PANEL_BASE, ALIGN[align])}>
      <div className={cn("flex border border-[hsl(var(--gold)/0.25)] bg-royal shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]", two ? "w-[640px]" : "w-[520px]")}>
        {item.feature && <Feature feature={item.feature} />}
        <div className="flex-1">
          <PanelLinks links={item.children} cols={two ? 2 : 1} />
        </div>
      </div>
    </div>
  );
}

/** Desktop Explore dropdown: the section's pages, and every town with its photograph, numeral and Oba. */
function ExplorePanel({ item }: { item: NavItem }) {
  return (
    <div className={cn(PANEL_BASE, ALIGN.left)}>
      <div className="flex w-[620px] border border-[hsl(var(--gold)/0.25)] bg-royal shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]">
        {item.children.length > 0 && (
          <div className="w-[250px] shrink-0 border-r border-white/10">
            <PanelLinks links={item.children} />
          </div>
        )}
        <div className="flex-1">
          <div className="flex items-baseline justify-between border-b border-white/10 px-6 py-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-light">The Seven Towns</p>
            <p className="text-[11px] text-white/45">Each with its own Oba, under the Orimolusi</p>
          </div>
          <ul className="grid grid-cols-2 gap-1 p-3">
            {TOWNS.map((t) => (
              <li key={t.key}>
                <Link to={t.slug} className="group/town flex items-center gap-3 p-2.5 transition-colors hover:bg-white/5">
                  <span className="relative h-12 w-16 shrink-0 overflow-hidden bg-charcoal">
                    <img
                      src={t.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover opacity-80 transition duration-500 group-hover/town:scale-110 group-hover/town:opacity-100"
                      style={{ objectPosition: t.imagePosition }}
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-baseline gap-2">
                      <span className="text-[10px] font-semibold tracking-[0.2em] text-gold">{t.numeral}</span>
                      <span className="font-display text-[1.1rem] leading-tight text-ivory group-hover/town:text-gold-light">{t.name}</span>
                    </span>
                    <span className="block truncate text-[11px] text-white/50">{t.oba.title}</span>
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link to="/explore/towns" className="flex h-full items-center justify-between gap-3 border border-[hsl(var(--gold)/0.35)] p-4 text-ivory transition-colors hover:bg-accent hover:text-royal">
                <span className="font-display text-[1.1rem]">All seven towns</span>
                <ArrowRight size={16} aria-hidden />
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
