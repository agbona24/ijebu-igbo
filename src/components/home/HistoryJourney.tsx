import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Img, Reveal, SectionHeader } from "@/components/site/primitives";
import { ERAS, TIMELINE } from "@/data/timeline";
import { ScrollTilt, Tilt3D } from "@/components/site/cinema";

const HIGHLIGHTS = ["founding", "adeboye-1947", "markets-1949", "sopenlukale-2003", "orimolusi-2022"];

/** Homepage teaser for the historical journey: eras as chapters, five milestones as a filmstrip. */
export default function HistoryJourney() {
  const highlights = HIGHLIGHTS.map((id) => TIMELINE.find((t) => t.id === id)!).filter(Boolean);
  const strip = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // The gold line draws itself as the milestones scroll into view.
  const { scrollYProgress } = useScroll({ target: strip, offset: ["start 85%", "end 55%"] });
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section aria-labelledby="journey-title" className="section-padding overflow-hidden bg-surface">
      <div className="container-main">
        <SectionHeader
          eyebrow="The Historical Journey"
          title={<span id="journey-title">From hunting camps to a kingdom</span>}
          intro="Five eras of documented history — from the founding at Oke-Tako to the restoration of the Orimolusi throne."
          action={{ to: "/heritage/timeline", label: "Explore the full timeline" }}
        />

        {/* Chapters */}
        <Reveal>
          <ol className="grid grid-cols-2 border-t border-foreground/15 sm:grid-cols-3 lg:grid-cols-5">
            {ERAS.map((era, i) => (
              <li key={era.name} className="border-b border-foreground/15 py-6 pr-4 lg:border-b-0 lg:pr-6">
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-ink">
                  Era {["I", "II", "III", "IV", "V"][i]}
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
      <div ref={strip} className="container-main relative mt-14">
        <div aria-hidden className="absolute left-0 right-0 top-0 hidden h-px bg-foreground/15 lg:block">
          <motion.span style={{ scaleX: reduce ? 1 : draw }} className="block h-full origin-left bg-[hsl(var(--gold))]" />
        </div>
        <ScrollTilt from={28}>
        <ul className="scrollbar-hide -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
          {highlights.map((m, i) => (
            <li key={m.id} className="relative w-[72%] shrink-0 snap-start sm:w-[44%] lg:w-auto lg:pt-8">
              <span aria-hidden className="absolute left-0 top-0 hidden h-[9px] w-[9px] -translate-y-1/2 rotate-45 bg-[hsl(var(--gold))] lg:block" />
              <Reveal delay={i * 0.07}>
                <article className="group">
                  <Tilt3D max={10} className="shadow-[0_35px_60px_-35px_rgba(0,0,0,0.6)]">
                  <div className="relative aspect-[4/5] overflow-hidden bg-royal">
                    {m.image ? (
                      <Img src={m.image.src} alt={m.image.alt} position={m.image.position} className="transition-transform duration-1000 group-hover:scale-105" />
                    ) : (
                      <div className="grain flex h-full items-end bg-royal p-5">
                        <span className="relative z-10 font-display text-5xl italic text-gold-light/80">{m.date}</span>
                      </div>
                    )}
                  </div>
                  </Tilt3D>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-ink tabular-nums">{m.date}</p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold leading-tight text-foreground">{m.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{m.description}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
        </ScrollTilt>
        <Reveal className="mt-8 lg:hidden">
          <Link to="/heritage/timeline" className="link-gold text-foreground">
            Explore the full timeline <ArrowRight size={14} aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
