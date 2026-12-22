import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import { Img, Reveal, SectionHeader } from "@/components/site/primitives";
import { ARCHIVE, GALLERY_CATEGORIES } from "@/data/gallery";
import { cn } from "@/lib/utils";
import { ScrollTilt, Tilt3D } from "@/components/site/cinema";

const PICKS = [
  "/images/events/kabiyesi-horse-gift-ojude-oba-2026.webp",
  "/images/oba-adeboye-2.webp",
  "/images/oke-sopen/iledi-osugbo-ibile.webp",
  "/images/atikori/oke-oyinbo-colonial-office.webp",
  "/images/oke-sopen/obada-market.webp",
];

const SLOTS = [
  "col-span-2 row-span-2 lg:col-span-2 lg:row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1 lg:col-span-1",
  "col-span-1 row-span-1 lg:col-span-1",
];

/** A curated glimpse into the digital archive. */
export default function ArchiveTeaser() {
  const items = PICKS.map((src) => ARCHIVE.find((a) => a.src === src)!).filter(Boolean);
  const counts = GALLERY_CATEGORIES.map((c) => ({ c, n: ARCHIVE.filter((a) => a.category === c).length })).filter((x) => x.n > 0);

  return (
    <section aria-labelledby="archive-title" className="grain relative bg-royal text-ivory">
      <div className="container-main relative z-10 section-padding">
        <SectionHeader
          dark
          eyebrow="The Heritage Archive"
          title={<span id="archive-title">A living archive in pictures</span>}
          intro="Royal portraits, archival photographs, landmarks and film from Ojude Oba — catalogued, captioned and searchable."
          action={{ to: "/gallery", label: "Enter the archive" }}
        />

        <ScrollTilt from={32}>
        <div className="grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:gap-4 lg:auto-rows-[220px] lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.src} delay={i * 0.06} className={cn(SLOTS[i])}>
              <Tilt3D max={i === 0 ? 5 : 9} className="h-full shadow-[0_40px_70px_-40px_rgba(0,0,0,0.9)]">
              <Link
                to={`/gallery?category=${encodeURIComponent(item.category)}`}
                className="group relative block h-full overflow-hidden bg-white/5"
              >
                <Img
                  src={item.src}
                  alt={item.alt}
                  position={i === 1 ? "50% 20%" : undefined}
                  className={cn("transition-transform duration-[1.2s] ease-weighted group-hover:scale-105", i === 1 && "grayscale")}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-95 sm:via-black/10 sm:opacity-80 transition-opacity group-hover:opacity-100" />
                {item.video && (
                  <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-black/30 backdrop-blur-sm">
                    <Play size={14} className="ml-0.5 fill-white text-white" aria-hidden />
                    <span className="sr-only">Film</span>
                  </span>
                )}
                <span className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
                  <span className={cn("block text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light", i > 0 && "hidden sm:block")}>{item.category}</span>
                  <span className={cn("mt-1 block font-display leading-tight text-ivory", i === 0 ? "text-xl sm:text-3xl" : "text-[15px] sm:text-lg line-clamp-2")}>
                    {item.caption}
                  </span>
                </span>
              </Link>
              </Tilt3D>
            </Reveal>
          ))}
        </div>
        </ScrollTilt>

        <Reveal className="scrollbar-hide -mx-5 mt-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:mt-10 sm:flex-wrap sm:px-0">
          {counts.map(({ c, n }) => (
            <Link
              key={c}
              to={`/gallery?category=${encodeURIComponent(c)}`}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 border border-white/15 sm:min-h-[40px] px-4 text-[12px] text-white/75 transition-colors hover:border-accent hover:text-gold-light"
            >
              {c} <span className="text-white/40 tabular-nums">{n}</span>
            </Link>
          ))}
          <Link to="/gallery" className="inline-flex min-h-[44px] shrink-0 items-center gap-2 px-2 sm:min-h-[40px] text-[12px] font-semibold uppercase tracking-[0.18em] text-gold-light">
            View all <ArrowRight size={13} aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
