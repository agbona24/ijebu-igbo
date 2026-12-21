import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Img, Reveal, SectionHeader } from "@/components/site/primitives";
import { TOWN_OBAS } from "@/data/towns";
import { Tilt3D, lift } from "@/components/site/cinema";

/** Royal profile cards with one consistent portrait treatment. */
export function ObaCard({ oba }: { oba: (typeof TOWN_OBAS)[number] }) {
  return (
    <article className="group flex h-full flex-col">
      <Tilt3D max={9} className="shadow-[0_30px_60px_-35px_rgba(0,0,0,0.55)]">
      <Link to={`/royal/obas/${oba.slug}`} tabIndex={-1} aria-hidden className="relative block aspect-[3/4] overflow-hidden bg-surface">
        <Img
          src={oba.portrait}
          alt=""
          position={oba.portraitPosition}
          crop={oba.portraitCrop}
          className="transition-transform duration-[1.2s] ease-weighted group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 ring-1 ring-inset ring-black/5" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent" />
      </Link>
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-3 left-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/95 [text-shadow:0_2px_10px_rgba(0,0,0,0.6)]"
        style={lift(40)}
      >
        {oba.town.name}
      </span>
      </Tilt3D>
      <div className="flex flex-1 flex-col pt-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-ink">The {oba.title}</p>
        <h3 className="mt-2 font-display text-[1.45rem] font-semibold leading-[1.1] text-foreground">
          <Link to={`/royal/obas/${oba.slug}`} className="hover:text-gold-ink transition-colors">
            {oba.shortName}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{oba.intro}</p>
        <Link to={`/royal/obas/${oba.slug}`} className="link-gold mt-auto self-start pt-5 text-foreground">
          View profile <ArrowRight size={13} aria-hidden />
          <span className="sr-only"> of the {oba.title} of {oba.town.name}</span>
        </Link>
      </div>
    </article>
  );
}

export default function SevenObas() {
  return (
    <section aria-labelledby="obas-title" className="section-padding bg-background">
      <div className="container-main">
        <SectionHeader
          eyebrow="The Council of Obas"
          title={<span id="obas-title">The seven Town Obas</span>}
          intro="Each town is governed by its own Oba, styled His Royal Highness, under the paramount authority of the Orimolusi."
          action={{ to: "/royal/obas", label: "Meet all the Obas" }}
        />

        {/* Mobile: swipeable shelf. Desktop: four-column grid. */}
        <div className="scrollbar-hide -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-14 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {TOWN_OBAS.map((oba, i) => (
            <Reveal key={oba.slug} delay={(i % 4) * 0.07} className="w-[76%] shrink-0 snap-start sm:w-auto">
              <ObaCard oba={oba} />
            </Reveal>
          ))}

          {/* Eighth cell: the council as a whole */}
          <Reveal delay={0.2} className="w-[76%] shrink-0 snap-start sm:w-auto">
            <Tilt3D max={8} className="h-full">
            <Link
              to="/royal/institutions"
              className="group flex h-full min-h-[340px] flex-col justify-between bg-royal p-7 text-ivory transition-colors hover:bg-brown [transform-style:preserve-3d]"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-light">Ruling hierarchy</span>
              <span>
                <span className="block font-display text-[2rem] leading-[1.05]">
                  One Orimolusi, seven Town Obas, and the Baales of their villages.
                </span>
                <span className="mt-6 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-gold-light">
                  See the full council <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </span>
            </Link>
            </Tilt3D>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
