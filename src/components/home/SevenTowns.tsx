import { Link } from "react-router-dom";
import { ArrowRight, Crown } from "lucide-react";
import { Img, Reveal, SectionHeader } from "@/components/site/primitives";
import { TOWNS, type Town } from "@/data/towns";
import { cn } from "@/lib/utils";

/**
 * Editorial magazine grid of the seven towns — varied proportions, text set
 * beneath each image (never on top of it) for legibility.
 */
const LAYOUT: Record<string, { col: string; aspect: string; offset?: string; size: "xl" | "lg" | "md" }> = {
  "oke-sopen": { col: "lg:col-span-7", aspect: "aspect-[4/3] lg:aspect-[16/11]", size: "xl" },
  ojowo: { col: "lg:col-span-5", aspect: "aspect-[4/3] lg:aspect-[4/5]", offset: "lg:mt-12", size: "lg" },
  atikori: { col: "lg:col-span-4", aspect: "aspect-[4/3] lg:aspect-square", size: "md" },
  "oke-agbo": { col: "lg:col-span-4", aspect: "aspect-[4/3] lg:aspect-square", offset: "lg:mt-8", size: "md" },
  japara: { col: "lg:col-span-4", aspect: "aspect-[4/3] lg:aspect-square", size: "md" },
};

export function TownCard({ town, size = "md", aspect = "aspect-[4/3]", headingLevel = 3 }: {
  town: Town;
  size?: "xl" | "lg" | "md";
  aspect?: string;
  headingLevel?: 2 | 3;
}) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="group">
      <Link to={town.slug} className="block" aria-label={`Explore ${town.name}`} tabIndex={-1}>
        <div className={cn("relative overflow-hidden bg-surface", aspect)}>
          <Img
            src={town.image}
            alt={town.imageAlt}
            position={town.imagePosition}
            crop={town.imageCrop}
            className="transition-transform duration-[1.2s] ease-weighted group-hover:scale-[1.04]"
          />
          <span className="absolute left-4 top-4 bg-royal/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.24em] text-gold-light">
            {town.numeral}
          </span>
        </div>
      </Link>
      <div className="mt-4 grid gap-2 sm:mt-5 sm:gap-3">
        <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-ink">
          <Crown size={12} aria-hidden /> {town.institution}
        </p>
        <H
          className={cn(
            "font-display font-semibold leading-none text-foreground",
            size === "xl" ? "text-[1.9rem] sm:text-5xl" : size === "lg" ? "text-[1.9rem] sm:text-[2.6rem]" : "text-[1.9rem] sm:text-4xl",
          )}
        >
          <Link to={town.slug} className="hover:text-gold-ink transition-colors">
            {town.name}
          </Link>
        </H>
        <p className="font-display text-base italic sm:text-lg leading-snug text-foreground/80">{town.tagline}</p>
        <p className={cn("text-body line-clamp-4 sm:line-clamp-none", size === "md" && "lg:line-clamp-4")}>{town.history}</p>
        <Link to={town.slug} className="link-gold mt-1 self-start text-foreground">
          Explore {town.name} <ArrowRight size={14} aria-hidden />
        </Link>
      </div>
    </article>
  );
}

export default function SevenTowns({ showHeader = true }: { showHeader?: boolean }) {
  const founding = TOWNS.filter((t) => LAYOUT[t.key]);
  const newest = TOWNS.filter((t) => !LAYOUT[t.key]);

  return (
    <section aria-labelledby={showHeader ? "towns-title" : undefined} className="section-padding bg-card">
      <div className="container-main">
        {showHeader && (
          <SectionHeader
            eyebrow="The Seven Towns"
            title={<span id="towns-title">Seven towns, one kingdom</span>}
            intro="Five hunting camps became the founding towns of Ijebu-Igbo. Two more have since been raised to Obaship. Each keeps its own Oba, chiefs, quarters and memory."
            action={{ to: "/explore/towns", label: "All seven towns" }}
          />
        )}

        <div className="grid gap-x-10 gap-y-9 sm:gap-y-12 lg:grid-cols-12 lg:gap-y-14">
          {founding.map((town, i) => {
            const l = LAYOUT[town.key];
            return (
              <Reveal key={town.key} delay={(i % 3) * 0.08} className={cn(l.col, l.offset)}>
                <TownCard town={town} size={l.size} aspect={l.aspect} />
              </Reveal>
            );
          })}
        </div>

        {/* The two newest Obaships */}
        <Reveal className="mt-10 border-t sm:mt-14 border-foreground/15 pt-8 lg:mt-16">
          <p className="label-accent">Raised to Obaship</p>
          <div className="grid gap-7 md:grid-cols-2 md:gap-10 md:gap-12">
            {newest.map((town) => (
              <article key={town.key} className="group grid grid-cols-[104px_1fr] gap-4 sm:grid-cols-[160px_1fr] sm:gap-7">
                <Link to={town.slug} tabIndex={-1} aria-hidden className="block aspect-[4/5] overflow-hidden bg-surface">
                  <Img src={town.image} alt="" position={town.imagePosition} crop={town.imageCrop} className="transition-transform duration-700 group-hover:scale-105" />
                </Link>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-ink">
                    {town.numeral} · {town.institution}
                  </p>
                  <h3 className="mt-2 font-display text-[1.6rem] font-semibold leading-none text-foreground sm:text-4xl">
                    <Link to={town.slug} className="hover:text-gold-ink transition-colors">{town.name}</Link>
                  </h3>
                  <p className="mt-2 text-body line-clamp-5 sm:mt-3 sm:line-clamp-none">{town.history}</p>
                  <Link to={town.slug} className="link-gold mt-4 text-foreground">
                    Explore {town.name} <ArrowRight size={14} aria-hidden />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
