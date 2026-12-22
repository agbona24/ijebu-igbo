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
        className="pointer-events-none absolute bottom-3 left-3 sm:left-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/95 [text-shadow:0_2px_10px_rgba(0,0,0,0.6)]"
        style={lift(40)}
      >
        {oba.town.name}
      </span>
      </Tilt3D>
      <div className="flex flex-1 flex-col pt-3 sm:pt-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-ink">The {oba.title}</p>
        <h3 className="mt-1 font-display text-[1.1rem] sm:mt-2 sm:text-[1.45rem] font-semibold leading-[1.1] text-foreground">
          <Link to={`/royal/obas/${oba.slug}`} className="hover:text-gold-ink transition-colors">
            {oba.shortName}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 hidden text-sm sm:[display:-webkit-box] leading-relaxed text-muted-foreground">{oba.intro}</p>
        <Link to={`/royal/obas/${oba.slug}`} className="link-gold mt-auto !hidden self-start pt-5 text-foreground sm:!inline-flex">
          View profile <ArrowRight size={13} aria-hidden />
          <span className="sr-only"> of the {oba.title} of {oba.town.name}</span>
        </Link>
      </div>
    </article>
  );
}

/** Compact portrait for the homepage row: picture, title and name only. */
function ObaTile({ oba }: { oba: (typeof TOWN_OBAS)[number] }) {
  return (
    <Link to={`/royal/obas/${oba.slug}`} className="group flex h-full flex-col">
      <span className="relative block aspect-[3/4] overflow-hidden bg-surface">
        <Img
          src={oba.portrait}
          alt=""
          position={oba.portraitPosition}
          crop={oba.portraitCrop}
          className="transition-transform duration-[1.2s] ease-weighted group-hover:scale-[1.05]"
        />
        <span className="absolute inset-0 ring-1 ring-inset ring-black/5" />
        <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />
        <span className="absolute bottom-2.5 left-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/90">
          {oba.town.name}
        </span>
      </span>
      <span className="mt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-ink">The {oba.title}</span>
      <span className="mt-1 font-display text-[1.05rem] font-semibold leading-snug text-foreground transition-colors group-hover:text-gold-ink">
        {oba.shortName}
      </span>
    </Link>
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

        {/* Mobile: swipeable shelf. Wider screens: all seven in one or two rows. */}
        <ul className="scrollbar-hide -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-x-5 sm:gap-y-8 sm:overflow-visible sm:px-0 xl:grid-cols-7">
          {TOWN_OBAS.map((oba, i) => (
            <li key={oba.slug} className="w-[40%] shrink-0 snap-start sm:w-auto">
              <Reveal delay={(i % 7) * 0.05} className="h-full">
                <ObaTile oba={oba} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
