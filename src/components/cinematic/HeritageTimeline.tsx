import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ERAS, TIMELINE } from "@/data/timeline";
import { Img, Reveal } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

/**
 * Section E: the documented timeline as a horizontal track. Scroll, swipe,
 * use the arrows or jump to an era. Dates are shown exactly as recorded.
 */
export default function HeritageTimeline() {
  const track = useRef<HTMLOListElement>(null);
  const [era, setEra] = useState(ERAS[0].name);

  const scrollBy = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: "smooth" });
  const jump = (name: string) => {
    const el = track.current?.querySelector<HTMLElement>(`[data-era="${name}"]`);
    if (el && track.current) track.current.scrollTo({ left: el.offsetLeft - track.current.offsetLeft, behavior: "smooth" });
  };
  const onScroll = () => {
    const t = track.current;
    if (!t) return;
    const items = Array.from(t.querySelectorAll<HTMLElement>("[data-era]"));
    const first = items.find((i) => i.offsetLeft - t.offsetLeft + i.offsetWidth / 2 >= t.scrollLeft);
    if (first?.dataset.era) setEra(first.dataset.era as typeof era);
  };

  return (
    <section aria-labelledby="timeline-title" className="section-padding overflow-hidden bg-surface">
      <div className="container-main">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="label-accent">History</p>
            <h2 id="timeline-title" className="heading-section">
              Through the <em className="text-gold-ink">centuries</em>
            </h2>
          </div>
          <div className="flex items-center gap-3 lg:col-span-5 lg:justify-end">
            <button type="button" onClick={() => scrollBy(-1)} className="tap-target border border-foreground/20 hover:border-foreground" aria-label="Earlier">
              <ArrowLeft size={18} />
            </button>
            <button type="button" onClick={() => scrollBy(1)} className="tap-target border border-foreground/20 hover:border-foreground" aria-label="Later">
              <ArrowRight size={18} />
            </button>
            <Link to="/heritage/timeline" className="link-gold ml-3 text-sm text-foreground">
              Full timeline <ArrowRight size={14} aria-hidden />
            </Link>
          </div>
        </Reveal>

        <nav aria-label="Eras" className="mt-8 -mx-5 overflow-x-auto px-5 [scrollbar-width:none]">
          <ol className="flex min-w-max gap-2">
            {ERAS.map((e) => (
              <li key={e.name}>
                <button
                  type="button"
                  onClick={() => jump(e.name)}
                  aria-current={era === e.name ? "step" : undefined}
                  className={cn(
                    "border px-4 py-2 text-left text-sm transition-colors",
                    era === e.name ? "border-foreground bg-foreground text-background" : "border-foreground/15 text-foreground hover:border-[hsl(var(--gold)/0.7)]",
                  )}
                >
                  {e.name} <span className="ml-1 text-xs opacity-60">{e.span}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <div className="relative mt-10">
        <span className="absolute inset-x-0 top-[13px] h-px bg-gradient-to-r from-transparent via-[hsl(var(--gold)/0.6)] to-transparent" aria-hidden />
        <ol
          ref={track}
          onScroll={onScroll}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-[var(--tl-pad)] pb-6 [--tl-pad:1.25rem] [scroll-padding-inline:var(--tl-pad)] sm:[--tl-pad:1.5rem] lg:[--tl-pad:max(2.5rem,calc((100vw-87.5rem)/2+2.5rem))] [scrollbar-width:thin]"
          tabIndex={0}
          aria-label="Timeline of Ijebu-Igbo"
        >
          {TIMELINE.map((e) => (
            <li key={e.id} data-era={e.era} className="w-[78vw] max-w-[340px] shrink-0 snap-start">
              <span className="relative z-10 block h-[27px]">
                <span className="absolute left-0 top-[8px] h-[11px] w-[11px] rotate-45 border border-[hsl(var(--gold))] bg-surface" aria-hidden />
              </span>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-ink">{e.date}</p>
              <h3 className="mt-2 font-display text-[1.45rem] leading-tight text-foreground">{e.title}</h3>
              {e.image && (
                <div className="mt-4 aspect-[16/10] overflow-hidden bg-background">
                  <Img src={e.image.src} alt={e.image.alt} position={e.image.position} className="h-full w-full object-cover" />
                </div>
              )}
              <p className="mt-3 line-clamp-5 text-sm leading-relaxed text-muted-foreground">{e.description}</p>
              {e.link && (
                <Link to={e.link.to} className="link-gold mt-3 text-xs text-foreground">
                  {e.link.label} <ArrowRight size={12} aria-hidden />
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
