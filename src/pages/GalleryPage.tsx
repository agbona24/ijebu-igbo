import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Play, Search, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import PageHero from "@/components/site/PageHero";
import ArchiveLightbox from "@/components/ArchiveLightbox";
import ContributeSection from "@/components/home/ContributeSection";
import { useSanityGallery } from "@/hooks/useSanityGallery";
import { GALLERY_CATEGORIES } from "@/data/gallery";
import { TOWNS } from "@/data/towns";
import { cn } from "@/lib/utils";

const PAGE = 24;

export default function GalleryPage() {
  const { data: items = [] } = useSanityGallery();
  const [params, setParams] = useSearchParams();
  const category = params.get("category") ?? "All";
  const town = params.get("town") ?? "all";
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [shown, setShown] = useState(PAGE);
  const [active, setActive] = useState<number | null>(null);

  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (!value || value === "All" || value === "all") next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
    setShown(PAGE);
  };

  const categories = useMemo(() => {
    const present = new Set(items.map((i) => i.category));
    return ["All", ...GALLERY_CATEGORIES.filter((c) => present.has(c)), ...(present.has("Archive") ? ["Archive"] : [])];
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (i) =>
        (category === "All" || i.category === category) &&
        (town === "all" || i.town === town) &&
        (!q || `${i.caption ?? ""} ${i.alt} ${i.category}`.toLowerCase().includes(q)),
    );
  }, [items, category, town, query]);

  const visible = filtered.slice(0, shown);

  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo path="/gallery" image="/images/events/kabiyesi-horse-gift-ojude-oba-2026.webp" />
      <main id="main">
        <PageHero
          eyebrow="The Heritage Archive"
          title={<>A digital <span className="italic text-gold-light">archive</span></>}
          crumbs={[{ label: "Gallery" }]}
          intro={`${items.length} photographs and films — royal portraits, ceremonies, landmarks and records of community life across the seven towns of Ijebu-Igbo.`}
          backdrop="/images/oke-sopen/obada-market.webp"
        />

        {/* Controls */}
        <section aria-label="Filter the archive" className="sticky top-16 z-30 border-b border-foreground/10 bg-background/95 backdrop-blur">
          <div className="container-main flex flex-col gap-3 py-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="scrollbar-hide -mx-5 flex gap-1.5 overflow-x-auto px-5 lg:mx-0 lg:flex-wrap lg:px-0">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setParam("category", c)}
                  aria-pressed={category === c}
                  className={cn(
                    "min-h-[40px] shrink-0 border px-3.5 text-[13px] transition-colors",
                    category === c ? "border-foreground bg-foreground text-background" : "border-foreground/15 text-foreground/75 hover:border-foreground/40",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <label className="sr-only" htmlFor="archive-town">Town</label>
              <select
                id="archive-town"
                value={town}
                onChange={(e) => setParam("town", e.target.value)}
                className="min-h-[40px] border border-foreground/15 bg-card px-3 text-[13px] text-foreground focus:border-accent focus:outline-none"
              >
                <option value="all">All towns</option>
                {TOWNS.map((t) => (
                  <option key={t.key} value={t.key}>{t.name}</option>
                ))}
              </select>
              <div className="relative flex-1 lg:w-64">
                <label htmlFor="archive-search" className="sr-only">Search the archive</label>
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden />
                <input
                  id="archive-search"
                  type="search"
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setShown(PAGE); }}
                  placeholder="Search captions…"
                  className="min-h-[40px] w-full border border-foreground/15 bg-card pl-9 pr-9 text-[13px] focus:border-accent focus:outline-none"
                />
                {query && (
                  <button type="button" onClick={() => setQuery("")} className="absolute right-1 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-muted-foreground" aria-label="Clear search">
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding !pt-10 bg-background" aria-live="polite">
          <div className="container-main">
            <p className="mb-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              {filtered.length} {filtered.length === 1 ? "record" : "records"}
              {category !== "All" && <> · {category}</>}
              {town !== "all" && <> · {TOWNS.find((t) => t.key === town)?.name}</>}
            </p>

            {filtered.length === 0 ? (
              <p className="py-20 text-center font-display text-2xl text-foreground/60">No records match. Try another category or search.</p>
            ) : (
              <ul className="columns-2 gap-3 sm:gap-4 md:columns-3 xl:columns-4">
                {visible.map((item, i) => (
                  <li key={`${item.src}-${i}`} className="mb-3 break-inside-avoid sm:mb-4">
                    <figure>
                      <button
                        type="button"
                        onClick={() => setActive(i)}
                        className="group relative block w-full overflow-hidden bg-surface text-left"
                        aria-label={`${item.video ? "Play film" : "View photograph"}: ${item.caption ?? item.alt}`}
                      >
                        <img
                          src={item.src}
                          alt={item.alt}
                          loading={i < 8 ? "eager" : "lazy"}
                          decoding="async"
                          className={cn(
                            "w-full object-cover transition-transform duration-[1.2s] ease-weighted group-hover:scale-[1.03]",
                            item.orientation === "portrait" ? "aspect-[4/5]" : item.orientation === "square" ? "aspect-square" : "aspect-[4/3]",
                          )}
                        />
                        <span className="absolute inset-0 bg-royal/0 transition-colors duration-500 group-hover:bg-royal/25" aria-hidden />
                        {item.video && (
                          <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-black/35 backdrop-blur-sm" aria-hidden>
                            <Play size={18} className="ml-0.5 fill-white text-white" />
                          </span>
                        )}
                      </button>
                      <figcaption className="mt-2.5 mb-2">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-ink">{item.category}</span>
                        <span className="mt-1 block text-[13px] leading-snug text-foreground/80">{item.caption ?? item.alt}</span>
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            )}

            {shown < filtered.length && (
              <div className="mt-12 text-center">
                <button type="button" onClick={() => setShown((s) => s + PAGE)} className="btn-outline">
                  Show more records ({filtered.length - shown} remaining)
                </button>
              </div>
            )}
          </div>
        </section>

        <ContributeSection />
      </main>

      <ArchiveLightbox items={visible} index={active} onClose={() => setActive(null)} onIndex={setActive} />
      <Footer />
      <BackToTop />
    </div>
  );
}
