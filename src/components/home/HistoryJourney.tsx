import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Img, Reveal, SectionHeader } from "@/components/site/primitives";
import { ERAS, TIMELINE } from "@/data/timeline";

const HIGHLIGHTS = ["founding", "adeboye-1947", "markets-1949", "sopenlukale-2003", "orimolusi-2022"];

/** Homepage teaser for the historical journey: eras as chapters, five milestones as a filmstrip. */
export default function HistoryJourney() {
  const highlights = HIGHLIGHTS.map((id) => TIMELINE.find((t) => t.id === id)!).filter(Boolean);

  return (
    <section aria-labelledby="journey-title" className="section-padding overflow-hidden bg-surface">
      <div className="container-main">
        <SectionHeader
          eyebrow="The Historical Journey"
          title={<span id="journey-title">From hunting camps to a kingdom</span>}
          intro="Five chapters of documented history — from the founding at Oke-Tako to the restoration of the Orimolusi throne."
          action={{ to: "/heritage/timeline", label: "Explore the full timeline" }}
        />

        {/* Chapters */}
        <Reveal>
          <ol className="grid grid-cols-2 border-t border-foreground/15 sm:grid-cols-3 lg:grid-cols-5">
            {ERAS.map((era, i) => (
              <li key={era.name} className="border-b border-foreground/15 py-6 pr-4 lg:border-b-0 lg:pr-6">
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-ink">
                  Chapter {["I", "II", "III", "IV", "V"][i]}
                </span>
                <Link to={`/heritage/timeline#${era.name.toLowerCase().replace(/\s+/g, "-")}`} className="group mt-2 block">
                  <span className="block font-display text-2xl font-semibold leading-tight text-foreground group-hover:text-gold-ink">
                    {era.name}
                  </span>
                  <span className="mt-1 block text-sm tabular-nums text-foreground/70">{era.span}</span>
                  <span className="mt-2 block text-sm leading-snug text-muted-foreground">{era.summary}</span>
                </Link>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>

      {/* Filmstrip of milestones */}
      <div className="container-main mt-14">
        <ul className="scrollbar-hide -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
          {highlights.map((m, i) => (
            <li key={m.id} className="w-[72%] shrink-0 snap-start sm:w-[44%] lg:w-auto">
              <Reveal delay={i * 0.07}>
                <article className="group">
                  <div className="relative aspect-[4/5] overflow-hidden bg-royal">
                    {m.image ? (
                      <Img src={m.image.src} alt={m.image.alt} position={m.image.position} className="transition-transform duration-1000 group-hover:scale-105" />
                    ) : (
                      <div className="grain flex h-full items-end bg-royal p-5">
                        <span className="relative z-10 font-display text-5xl italic text-gold-light/80">{m.date}</span>
                      </div>
                    )}
                  </div>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-ink tabular-nums">{m.date}</p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold leading-tight text-foreground">{m.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{m.description}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-8 lg:hidden">
          <Link to="/heritage/timeline" className="link-gold text-foreground">
            Explore the full timeline <ArrowRight size={14} aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
