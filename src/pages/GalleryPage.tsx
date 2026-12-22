import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  BookOpen,
  Building2,
  CalendarDays,
  Camera,
  Crown,
  Expand,
  Film,
  History,
  Image as ImageIcon,
  Landmark,
  LayoutGrid,
  MapPin,
  Play,
  Search,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import BannerHero from "@/components/site/BannerHero";
import ArchiveLightbox from "@/components/ArchiveLightbox";
import ContributeSection from "@/components/home/ContributeSection";
import { Reveal } from "@/components/site/primitives";
import { useSanityGallery } from "@/hooks/useSanityGallery";
import type { GalleryItem } from "@/data/gallery";
import { TOWNS } from "@/data/towns";
import { BLOG_POSTS } from "@/data/blogPosts";
import { cn } from "@/lib/utils";

/** Visitor-facing groups over the archive's catalogue categories. */
const GROUPS: { key: string; label: string; icon: LucideIcon; categories: string[] }[] = [
  { key: "royalty", label: "Royalty", icon: Crown, categories: ["Royal personalities", "Royal ceremonies"] },
  { key: "festivals", label: "Festivals", icon: Sparkles, categories: ["Cultural festivals"] },
  { key: "landmarks", label: "Landmarks", icon: Landmark, categories: ["Historical landmarks"] },
  { key: "institutions", label: "Institutions", icon: Building2, categories: ["Traditional institutions"] },
  { key: "events", label: "Events", icon: CalendarDays, categories: ["Community events"] },
  { key: "places", label: "Places", icon: MapPin, categories: ["Town places"] },
  { key: "archive", label: "Archive", icon: History, categories: ["Historical photographs", "Archive"] },
];

/** Accept a group key or a catalogue category name (older links use those). */
const resolveGroup = (value: string | null) =>
  value ? GROUPS.find((g) => g.key === value || g.categories.includes(value)) ?? null : null;

const groupOf = (item: GalleryItem) => GROUPS.find((g) => g.categories.includes(item.category));

const PAGE = 10;

/**
 * Bento rhythm, repeating every ten tiles: three large, three medium, four small.
 * Column spans are out of 12 on desktop; phones use two columns with the first
 * of each row block at full width.
 */
const TILE = [
  "lg:col-span-5 lg:h-[340px] col-span-2 h-[260px]",
  "lg:col-span-3 lg:h-[340px] h-[200px]",
  "lg:col-span-4 lg:h-[340px] h-[200px]",
  "lg:col-span-4 lg:h-[230px] col-span-2 h-[220px]",
  "lg:col-span-4 lg:h-[230px] h-[170px]",
  "lg:col-span-4 lg:h-[230px] h-[170px]",
  "lg:col-span-3 lg:h-[190px] h-[150px]",
  "lg:col-span-3 lg:h-[190px] h-[150px]",
  "lg:col-span-3 lg:h-[190px] h-[150px]",
  "lg:col-span-3 lg:h-[190px] h-[150px]",
];

export default function GalleryPage() {
  const { data: items = [] } = useSanityGallery();
  const [params, setParams] = useSearchParams();
  const group = resolveGroup(params.get("category"));
  const town = params.get("town") ?? "all";
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [shown, setShown] = useState(PAGE);
  const [active, setActive] = useState<number | null>(null);

  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (!value || value === "all") next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
    setShown(PAGE);
  };

  const groups = useMemo(() => GROUPS.filter((g) => items.some((i) => g.categories.includes(i.category))), [items]);

  // In the "all" view, deal the groups out in turn so the first screen shows
  // palaces, people, festivals and places together rather than one long run.
  const ordered = useMemo(() => {
    const queues = GROUPS.map((g) => items.filter((i) => g.categories.includes(i.category)));
    const other = items.filter((i) => !groupOf(i));
    const out: GalleryItem[] = [];
    for (let k = 0; queues.some((q) => k < q.length); k++) queues.forEach((q) => q[k] && out.push(q[k]));
    return [...out, ...other];
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ordered.filter(
      (i) =>
        (!group || group.categories.includes(i.category)) &&
        (town === "all" || i.town === town) &&
        (!q || `${i.caption ?? ""} ${i.alt} ${i.category}`.toLowerCase().includes(q)),
    );
  }, [ordered, group, town, query]);

  const visible = filtered.slice(0, shown);
  const films = items.filter((i) => i.video).length;

  const STATS = [
    { icon: MapPin, value: String(TOWNS.length), label: "Towns" },
    { icon: Crown, value: String(TOWNS.length + 1), label: "Obas", note: "the Orimolusi and seven Town Obas" },
    { icon: Camera, value: String(items.length), label: "Photographs & films", note: films ? `${films} films` : undefined },
    { icon: BookOpen, value: String(BLOG_POSTS.length), label: "Library articles" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo path="/gallery" image="/images/places/ijebu-igbo-arch-sunset-1200.webp" />
      <main id="main">
        <BannerHero
          size="md"
          eyebrow="Ijebu-Igbo Heritage"
          crumb="Gallery"
          title={<span className="italic">Gallery</span>}
          intro="Photographs and films of Ijebu-Igbo's towns, palaces, landmarks, people and festivals."
        />

        <section aria-labelledby="gallery-title" className="hidden sm:block sm:pt-20">
          <div className="container-main text-center">
            <Reveal>
              <p className="label-accent justify-center">Gallery</p>
              <h2 id="gallery-title" className="heading-section">Moments that matter</h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                Palaces, landmarks, people and festivals: a visual record of Ijebu-Igbo's seven towns.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Controls */}
        <section aria-label="Filter the gallery" className="sticky top-16 z-30 sm:mt-10 overflow-x-clip border-y border-foreground/10 bg-background/95 backdrop-blur-md">
          <div className="container-main flex flex-col gap-2 py-3 sm:gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="scrollbar-hide -mx-5 flex min-w-0 gap-2 overflow-x-auto px-5 xl:mx-0 xl:px-0" role="group" aria-label="Category">
              {[null, ...groups].map((g) => {
                const Icon = g?.icon ?? LayoutGrid;
                const on = (group?.key ?? null) === (g?.key ?? null);
                const n = g ? items.filter((i) => g.categories.includes(i.category)).length : items.length;
                return (
                  <button
                    key={g?.key ?? "all"}
                    type="button"
                    onClick={() => setParam("category", g?.key ?? null)}
                    aria-pressed={on}
                    className={cn(
                      "inline-flex h-11 sm:h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-[13px] font-medium transition-colors",
                      on ? "border-royal bg-royal text-ivory" : "border-foreground/15 bg-card text-foreground hover:border-[hsl(var(--gold)/0.7)]",
                    )}
                  >
                    <Icon size={15} className={on ? "text-gold-light" : "text-gold-ink"} aria-hidden />
                    {g?.label ?? "All photos"}
                    <span className={cn("text-[11px]", on ? "text-white/55" : "text-muted-foreground")}>{n}</span>
                  </button>
                );
              })}
            </div>
            <div className="flex gap-2">
              <label className="sr-only" htmlFor="archive-town">Town</label>
              <select
                id="archive-town"
                value={town}
                onChange={(e) => setParam("town", e.target.value)}
                className="h-11 max-w-[8.5rem] sm:h-10 sm:max-w-none rounded-full border border-foreground/15 bg-card px-3 sm:px-4 text-[13px] text-foreground focus:border-accent focus:outline-none"
              >
                <option value="all">All towns</option>
                {TOWNS.map((t) => (
                  <option key={t.key} value={t.key}>{t.name}</option>
                ))}
              </select>
              <div className="relative min-w-0 flex-1 xl:w-56">
                <label htmlFor="archive-search" className="sr-only">Search the gallery</label>
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden />
                <input
                  id="archive-search"
                  type="search"
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setShown(PAGE); }}
                  placeholder="Search"
                  className="h-11 sm:h-10 w-full rounded-full border border-foreground/15 bg-card pl-9 pr-9 text-[13px] focus:border-accent focus:outline-none"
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

        <section className="py-5 sm:py-12" aria-live="polite">
          <div className="container-main">
            {filtered.length === 0 ? (
              <p className="py-20 text-center font-display text-2xl text-foreground/60">No photographs match. Try another category or search.</p>
            ) : (
              <ul className="grid grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-12">
                {visible.map((item, i) => {
                  const Icon = item.video ? Film : groupOf(item)?.icon ?? ImageIcon;
                  return (
                    <li key={`${item.src}-${i}`} className={TILE[i % TILE.length]}>
                      <button
                        type="button"
                        onClick={() => setActive(i)}
                        className="group relative block h-full w-full overflow-hidden rounded-lg bg-surface text-left shadow-[0_12px_30px_-18px_rgba(23,21,19,0.5)]"
                        aria-label={`${item.video ? "Play film" : "Open photograph"}: ${item.caption ?? item.alt}`}
                      >
                        <img
                          src={item.src}
                          alt={item.alt}
                          loading={i < 4 ? "eager" : "lazy"}
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-weighted group-hover:scale-[1.05]"
                        />
                        <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 sm:from-black/75 sm:via-black/5 to-transparent" aria-hidden />
                        {item.video && (
                          <span className="absolute left-3 top-3 flex h-9 w-9 sm:left-1/2 sm:top-1/2 sm:h-14 sm:w-14 sm:-translate-x-1/2 sm:-translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-black/35 backdrop-blur-sm" aria-hidden>
                            <Play size={16} className="ml-0.5 fill-white text-white" />
                          </span>
                        )}
                        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 sm:p-4">
                          <span className="flex min-w-0 items-center gap-2 text-white">
                            <Icon size={15} className="hidden shrink-0 opacity-85 sm:block" aria-hidden />
                            <span className="line-clamp-2 text-[13px] font-semibold leading-snug sm:text-sm">{item.caption ?? item.alt}</span>
                          </span>
                          <Expand size={15} className="hidden shrink-0 sm:block text-white/80 transition-transform group-hover:scale-110" aria-hidden />
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="mt-7 flex flex-col items-center gap-3 sm:mt-10 sm:gap-4">
              <p className="text-sm text-muted-foreground">
                Showing <span className="font-semibold text-foreground">{visible.length}</span> of{" "}
                <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
                {group ? group.label.toLowerCase() : "photographs and films"}
                {town !== "all" && <> from {TOWNS.find((t) => t.key === town)?.name}</>}
              </p>
              {shown < filtered.length && (
                <button type="button" onClick={() => setShown((s) => s + PAGE)} className="btn-outline rounded-full">
                  <LayoutGrid size={15} aria-hidden /> Show more photos
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section aria-label="The archive in numbers" className="container-main pb-10 sm:pb-20">
          <div className="grain relative grid grid-cols-2 gap-x-3 gap-y-6 overflow-hidden rounded-lg bg-royal px-5 py-7 sm:gap-y-8 sm:py-9 text-ivory sm:px-10 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <div key={s.label} className={cn("flex items-start gap-3 sm:gap-4 lg:px-6", i > 0 && "lg:border-l lg:border-white/10")}>
                <s.icon size={24} strokeWidth={1.4} className="mt-1 sm:h-[30px] sm:w-[30px] shrink-0 text-gold-light" aria-hidden />
                <div>
                  <p className="font-display text-[1.9rem] sm:text-[2.4rem] font-semibold leading-none">{s.value}</p>
                  <p className="mt-1 text-sm font-medium">{s.label}</p>
                  {s.note && <p className="mt-0.5 text-xs text-white/50">{s.note}</p>}
                </div>
              </div>
            ))}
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
