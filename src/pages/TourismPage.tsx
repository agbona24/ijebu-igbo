import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  Crown,
  GraduationCap,
  Landmark,
  LayoutGrid,
  Mail,
  MapPin,
  Plus,
  Search,
  Trees,
  Users,
  type LucideIcon,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { Img, Reveal } from "@/components/site/primitives";
import BannerHero from "@/components/site/BannerHero";
import { ArticleCard } from "@/components/site/TopicShelf";
import { PLACES, PLACE_CATEGORIES, TOWNS_WITHOUT_PLACES, type Place, type PlaceCategory } from "@/data/places";
import { TOWNS } from "@/data/towns";
import { BLOG_POSTS } from "@/data/blogPosts";
import { cn } from "@/lib/utils";

const ICONS: Record<PlaceCategory | "All", LucideIcon> = {
  All: LayoutGrid,
  "Culture & Heritage": Crown,
  Landmarks: Landmark,
  Institutions: GraduationCap,
  Recreation: Trees,
  Community: Users,
};

const PAGE = 12;
const TRAVEL = BLOG_POSTS.filter((p) => p.category === "Travel Guide").slice(0, 4);

function PlaceCard({ place }: { place: Place }) {
  const Icon = ICONS[place.category];
  const more = place.article ? `/library/${place.article}` : place.href;
  return (
    <article className="group flex h-full overflow-hidden border border-foreground/10 bg-card shadow-[0_1px_0_rgba(0,0,0,0.02)] transition-shadow duration-500 hover:shadow-[0_24px_50px_-24px_rgba(23,21,19,0.35)]">
      <div className="relative w-[36%] shrink-0 overflow-hidden bg-surface sm:w-[46%]">
        <Img
          src={place.image}
          alt={place.name}
          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-weighted group-hover:scale-[1.05]"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-6">
        <span className="hidden items-center gap-1.5 self-start border border-[hsl(var(--gold)/0.35)] sm:inline-flex bg-[hsl(var(--gold)/0.08)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-ink">
          <Icon size={12} aria-hidden /> {place.category}
        </span>
        <h3 className="font-display text-[1.15rem] sm:mt-3 sm:text-[1.45rem] font-semibold leading-[1.15] text-foreground">{place.name}</h3>
        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin size={12} aria-hidden /> {place.town}, Ijebu-Igbo
        </p>
        <p className={cn("mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground sm:mt-3 sm:line-clamp-none", !place.description && "hidden sm:block")}>
          {place.description ?? `Recorded among the places of ${place.town === "Ijebu-Igbo" ? "the town" : place.town}. A fuller description is still being documented.`}
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-3 sm:gap-y-2 sm:pt-5">
          <Link to={more} className="link-gold text-foreground sm:hidden">
            Learn more <ArrowRight size={13} aria-hidden />
            <span className="sr-only"> about {place.name}</span>
          </Link>
          <Link to={more} className="btn-primary !hidden !h-10 !px-4 !text-[11px] sm:!inline-flex">
            Learn more <ArrowRight size={13} aria-hidden />
            <span className="sr-only"> about {place.name}</span>
          </Link>
          {place.href !== more && (
            <Link to={place.href} className="link-gold !hidden text-xs text-foreground sm:!inline-flex">
              {place.town} page
            </Link>
          )}
          {place.mapQuery && (
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(place.mapQuery)}`}
              target="_blank"
              rel="noreferrer"
              className="link-gold text-xs text-foreground"
            >
              Map
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function TourismPage() {
  const [params, setParams] = useSearchParams();
  const active = (params.get("category") as PlaceCategory | null) ?? null;
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(PAGE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PLACES.filter(
      (p) =>
        (!active || p.category === active) &&
        (!q || `${p.name} ${p.town} ${p.category}`.toLowerCase().includes(q)),
    );
  }, [active, query]);

  const setCategory = (c: PlaceCategory | null) => {
    const next = new URLSearchParams(params);
    if (c) next.set("category", c);
    else next.delete("category");
    setParams(next, { replace: true });
    setShown(PAGE);
  };

  const count = (c: PlaceCategory) => PLACES.filter((p) => p.category === c).length;
  const townsWithPlaces = new Set(PLACES.map((p) => p.town).filter((t) => t !== "Ijebu-Igbo")).size;

  const STATS = [
    { icon: MapPin, value: String(TOWNS.length), label: "Towns", note: `${townsWithPlaces} with places recorded` },
    { icon: Building2, value: String(PLACES.length), label: "Places recorded", note: "and growing" },
    { icon: Crown, value: String(count("Culture & Heritage")), label: "Heritage sites", note: "palaces, shrines, colonial relics" },
    { icon: GraduationCap, value: String(count("Institutions")), label: "Institutions", note: "schools, courts, health, civic" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo path="/explore/places" />

      <main id="main">
        <BannerHero
          eyebrow="Explore Ijebu-Igbo"
          crumb="Places of interest"
          title={<>Notable Places<span className="block italic text-gold-light">of Interest</span></>}
          intro="Discover key landmarks, institutions and locations that showcase the rich history, culture and development of Ijebu-Igbo."
        />

        {/* ── Filters ──────────────────────────────────────────────────── */}
        <div className="sticky top-16 z-30 overflow-x-clip border-b border-foreground/10 bg-background/95 backdrop-blur-md">
          <div className="container-main flex flex-col gap-2 py-3 sm:gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="scrollbar-hide -mx-5 flex min-w-0 gap-2 overflow-x-auto px-5 lg:mx-0 lg:px-0" role="group" aria-label="Filter places by category">
              {[null, ...PLACE_CATEGORIES].map((c) => {
                const Icon = ICONS[c ?? "All"];
                const on = active === c;
                return (
                  <button
                    key={c ?? "all"}
                    type="button"
                    onClick={() => setCategory(c)}
                    aria-pressed={on}
                    className={cn(
                      "inline-flex h-11 sm:h-10 shrink-0 items-center gap-2 border px-4 text-[13px] font-medium transition-colors",
                      on
                        ? "border-royal bg-royal text-ivory"
                        : "border-foreground/15 bg-card text-foreground hover:border-[hsl(var(--gold)/0.7)]",
                    )}
                  >
                    <Icon size={15} className={on ? "text-gold-light" : "text-gold-ink"} aria-hidden />
                    {c ?? "All places"}
                    <span className={cn("text-[11px]", on ? "text-white/55" : "text-muted-foreground")}>
                      {c ? count(c) : PLACES.length}
                    </span>
                  </button>
                );
              })}
            </div>
            <label className="relative block lg:w-64">
              <span className="sr-only">Search places</span>
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShown(PAGE);
                }}
                placeholder="Search places or towns"
                className="h-11 sm:h-10 w-full border border-foreground/15 bg-card pl-9 pr-3 text-sm outline-none focus:border-[hsl(var(--gold))]"
              />
            </label>
          </div>
        </div>

        {/* ── Grid ─────────────────────────────────────────────────────── */}
        <section aria-label="Places" className="py-6 sm:py-16">
          <div className="container-main">
            <p className="mb-4 text-sm sm:mb-6 text-muted-foreground" aria-live="polite">
              {filtered.length} {filtered.length === 1 ? "place" : "places"}
              {active ? ` in ${active}` : ""}
              {query ? ` matching “${query}”` : ""}
            </p>
            {filtered.length ? (
              <ul className="grid gap-3 sm:gap-5 lg:grid-cols-2 lg:gap-6">
                {filtered.slice(0, shown).map((p) => (
                  <li key={p.id}>
                    <PlaceCard place={p} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="border border-dashed border-foreground/20 p-10 text-center text-muted-foreground">
                No places match. Try another category or search.
              </p>
            )}
            {filtered.length > shown && (
              <div className="mt-6 text-center sm:mt-10">
                <button type="button" onClick={() => setShown((n) => n + PAGE)} className="btn-outline">
                  Show more places ({filtered.length - shown})
                </button>
              </div>
            )}

            <Reveal className="mt-8 flex flex-col gap-5 sm:mt-12 border border-dashed border-[hsl(var(--gold)/0.6)] bg-[hsl(var(--gold)/0.06)] p-5 sm:p-7 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-ink">Being documented</p>
                <p className="mt-2 font-display text-xl leading-tight text-foreground sm:text-2xl">
                  Places in {TOWNS_WITHOUT_PLACES.join(", ").replace(/, ([^,]*)$/, " and $1")} are still being recorded
                </p>
                <p className="mt-2 text-sm text-muted-foreground">Send a photograph and a few lines about a landmark, and the archive team will review it.</p>
              </div>
              <Link to="/contact?topic=contribution&type=photographs" className="btn-dark shrink-0 self-start sm:self-auto">
                <Plus size={15} aria-hidden /> Add a place
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ── Stats ────────────────────────────────────────────────────── */}
        <section aria-label="Places in numbers" className="container-main">
          <div className="grain relative grid grid-cols-2 gap-x-3 gap-y-6 bg-royal px-5 py-7 sm:gap-y-8 sm:py-10 text-ivory sm:px-10 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <div key={s.label} className={cn("flex items-start gap-3 sm:gap-4 lg:px-6", i > 0 && "lg:border-l lg:border-white/10")}>
                <s.icon size={24} strokeWidth={1.4} className="mt-1 sm:h-[30px] sm:w-[30px] shrink-0 text-gold-light" aria-hidden />
                <div>
                  <p className="font-display text-[1.9rem] sm:text-[2.4rem] font-semibold leading-none">{s.value}</p>
                  <p className="mt-1 text-sm font-medium">{s.label}</p>
                  <p className="mt-0.5 text-xs text-white/50">{s.note}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Plan your visit ──────────────────────────────────────────── */}
        {TRAVEL.length > 0 && (
          <section aria-labelledby="plan-title" className="section-padding">
            <div className="container-main">
              <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="label-accent">Travel guide</p>
                  <h2 id="plan-title" className="heading-section">Plan your visit</h2>
                </div>
                <Link to="/library?category=Travel%20Guide" className="link-gold text-foreground">All travel guides</Link>
              </Reveal>
              <ul className="mt-6 grid gap-x-6 gap-y-5 sm:mt-10 sm:gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                {TRAVEL.map((p) => (
                  <li key={p.slug}><ArticleCard post={p} /></li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* ── Updates (no mailing list yet: shown, not faked) ──────────── */}
        <section aria-labelledby="updates-title" className="container-main pb-12 sm:pb-20">
          <div className="flex flex-col gap-6 border border-foreground/10 bg-surface p-5 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-5">
              <span className="hidden h-14 w-14 shrink-0 sm:flex items-center justify-center rounded-full bg-[hsl(var(--gold)/0.15)] text-gold-ink">
                <Mail size={24} aria-hidden />
              </span>
              <div>
                <h2 id="updates-title" className="font-display text-[1.4rem] sm:text-[1.8rem] font-semibold leading-tight text-foreground">
                  Stay updated on Ijebu-Igbo Heritage
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Email updates are coming soon. Until then, new stories and records appear first in the{" "}
                  <Link to="/library" className="link-gold text-foreground">Heritage Library</Link>.
                </p>
              </div>
            </div>
            <form className="flex w-full gap-2 lg:max-w-md" onSubmit={(e) => e.preventDefault()} aria-describedby="updates-note">
              <label className="sr-only" htmlFor="updates-email">Email address</label>
              <input
                id="updates-email"
                type="email"
                disabled
                placeholder="Coming soon"
                className="h-12 min-w-0 flex-1 border border-foreground/15 bg-card px-4 text-sm disabled:cursor-not-allowed disabled:opacity-70"
              />
              <button type="submit" disabled className="btn-dark disabled:cursor-not-allowed disabled:opacity-60">
                Subscribe
              </button>
              <span id="updates-note" className="sr-only">The mailing list is not open yet.</span>
            </form>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
