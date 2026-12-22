import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import PageHero from "@/components/site/PageHero";
import { Img, Reveal } from "@/components/site/primitives";
import { keepNames } from "@/lib/keepNames";
import { BLOG_POSTS } from "@/data/blogPosts";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 12;
const CATEGORIES = ["All", ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];
const readingTime = (content: string[]) => Math.max(1, Math.round(content.join(" ").split(/\s+/).length / 220));

export default function BlogPage() {
  const [params, setParams] = useSearchParams();
  const category = CATEGORIES.includes(params.get("category") ?? "") ? (params.get("category") as string) : "All";
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [page, setPage] = useState(1);

  const setCategory = (c: string) => {
    const next = new URLSearchParams(params);
    if (c === "All") next.delete("category");
    else next.set("category", c);
    setParams(next, { replace: true });
    setPage(1);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (!q || `${p.title} ${p.keyword} ${p.excerpt}`.toLowerCase().includes(q)),
    );
  }, [query, category]);

  const isBrowsing = category === "All" && !query.trim();
  const lead = isBrowsing ? filtered[0] : undefined;
  const rest = isBrowsing ? filtered.slice(1) : filtered;
  const pageCount = Math.max(1, Math.ceil(rest.length / PAGE_SIZE));
  const paginated = rest.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const goToPage = (p: number) => {
    setPage(Math.min(Math.max(p, 1), pageCount));
    document.getElementById("library-list")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo path="/library" />
      <main id="main">
        <PageHero
          eyebrow="The Heritage Library"
          title={<>Histories, records <span className="italic text-gold-light">&amp; accounts</span></>}
          crumbs={[{ label: "Heritage Library" }]}
          intro={`${BLOG_POSTS.length} articles on the history of Ijebu-Igbo, its royal institutions, traditional leadership, personalities, landmarks, culture and oral history.`}
        />

        {/* Shelves + search */}
        <section aria-label="Browse the library" className="sticky top-16 z-30 border-b border-foreground/10 bg-background/95 backdrop-blur">
          <div className="container-main flex flex-col gap-2 py-3 sm:gap-3 sm:py-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="scrollbar-hide -mx-5 flex gap-1.5 overflow-x-auto px-5 lg:mx-0 lg:flex-wrap lg:px-0">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  aria-pressed={category === c}
                  className={cn(
                    "min-h-[44px] sm:min-h-[40px] shrink-0 border px-3.5 text-[13px] transition-colors",
                    category === c ? "border-foreground bg-foreground text-background" : "border-foreground/15 text-foreground/75 hover:border-foreground/40",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="relative lg:w-72">
              <label htmlFor="library-search" className="sr-only">Search the library</label>
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <input
                id="library-search"
                type="search"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setPage(1); }}
                placeholder="Search articles…"
                className="min-h-[44px] sm:min-h-[40px] w-full border border-foreground/15 bg-card pl-9 pr-9 text-[13px] focus:border-accent focus:outline-none"
              />
              {query && (
                <button type="button" onClick={() => setQuery("")} className="absolute right-1 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-muted-foreground" aria-label="Clear search">
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Lead story */}
        {lead && page === 1 && (
          <section className="bg-background pt-8 sm:pt-20" aria-label="Featured article">
            <div className="container-main">
              <Reveal>
                <article className="group grid gap-4 border-b border-foreground/15 pb-8 sm:gap-8 sm:pb-14 lg:grid-cols-12 lg:items-center lg:gap-12">
                  <Link to={`/library/${lead.slug}`} tabIndex={-1} aria-hidden className="block aspect-[16/10] overflow-hidden bg-surface lg:col-span-7">
                    <Img src={lead.image} alt="" position="50% 25%" eager className="transition-transform duration-1000 group-hover:scale-[1.03]" />
                  </Link>
                  <div className="lg:col-span-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-ink">Featured · {lead.category}</p>
                    <h2 className="mt-2 font-display text-[clamp(1.6rem,1.1rem+2vw,3rem)] sm:mt-4 font-semibold leading-[1.05] text-foreground">
                      <Link to={`/library/${lead.slug}`} className="hover:text-gold-ink">{lead.title}</Link>
                    </h2>
                    <p className="mt-3 text-lead sm:mt-5">{lead.excerpt}</p>
                    <p className="mt-3 text-xs sm:mt-6 uppercase tracking-[0.18em] text-muted-foreground">
                      {lead.date} · {readingTime(lead.content)} min read
                    </p>
                  </div>
                </article>
              </Reveal>
            </div>
          </section>
        )}

        {/* Article list */}
        <section id="library-list" className="section-padding !pt-8 sm:!pt-14 scroll-mt-32 bg-background" aria-live="polite">
          <div className="container-main">
            <p className="mb-5 text-[11px] sm:mb-10 font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              {filtered.length === 0 ? "No articles found" : `${filtered.length} ${filtered.length === 1 ? "article" : "articles"}${category !== "All" ? ` · ${category}` : ""}`}
            </p>

            {filtered.length === 0 ? (
              <p className="py-16 text-center font-display text-2xl text-foreground/60">No articles match your search.</p>
            ) : (
              <div className="grid gap-x-8 gap-y-5 sm:gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                {paginated.map((post, i) => (
                  <Reveal key={post.slug} delay={(i % 3) * 0.05}>
                    <article className="group flex h-full gap-4 sm:flex-col sm:gap-0">
                      <Link to={`/library/${post.slug}`} tabIndex={-1} aria-hidden className="block h-24 w-24 shrink-0 overflow-hidden bg-surface sm:h-auto sm:w-auto sm:aspect-[3/2]">
                        <Img src={post.image} alt="" position="50% 30%" className="transition-transform duration-1000 group-hover:scale-[1.04]" />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                      <p className="text-[10px] sm:mt-5 font-semibold uppercase tracking-[0.22em] text-gold-ink">{post.category}</p>
                      <h2 className="mt-1.5 font-display text-[1.1rem] font-semibold leading-[1.2] sm:mt-2 sm:text-[1.55rem] sm:leading-[1.12] text-foreground">
                        <Link to={`/library/${post.slug}`} className="hover:text-gold-ink">{keepNames(post.title)}</Link>
                      </h2>
                      <p className="mt-1.5 line-clamp-2 text-sm sm:mt-3 sm:line-clamp-3 sm:text-[15px] leading-relaxed text-muted-foreground">{post.excerpt}</p>
                      <p className="mt-auto hidden items-center justify-between pt-5 sm:flex text-xs uppercase tracking-[0.16em] text-muted-foreground">
                        <span>{readingTime(post.content)} min read</span>
                        <ArrowUpRight size={15} className="text-gold-ink opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                      </p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            )}

            {pageCount > 1 && (
              <nav aria-label="Library pagination" className="mt-8 flex sm:mt-16 items-center justify-center gap-1.5">
                <button type="button" onClick={() => goToPage(page - 1)} disabled={page === 1} className="tap-target border border-foreground/15 disabled:opacity-30" aria-label="Previous page">
                  <ChevronLeft size={16} />
                </button>
                <span className="px-4 text-sm tabular-nums text-foreground/70 sm:hidden">Page {page} of {pageCount}</span>
                {Array.from({ length: pageCount }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => goToPage(p)}
                    aria-current={p === page ? "page" : undefined}
                    className={cn("tap-target !hidden text-sm sm:!flex tabular-nums", p === page ? "bg-foreground text-background" : "text-foreground/70 hover:bg-surface")}
                  >
                    {p}
                  </button>
                ))}
                <button type="button" onClick={() => goToPage(page + 1)} disabled={page === pageCount} className="tap-target border border-foreground/15 disabled:opacity-30" aria-label="Next page">
                  <ChevronRight size={16} />
                </button>
              </nav>
            )}
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
