import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PLACES, type Place } from "@/data/places";
import ParallaxImage from "./ParallaxImage";
import { Reveal } from "@/components/site/primitives";

/** Palaces, landmarks, markets and schools, all recorded on the town pages. */
const PICKS = ["aafin-orimolusi-palace", "obada-market", "molusi-college", "town-hall", "iledi-osugbo-ibile"];

/** Section G: places worth discovering. */
export default function PlacesShowcase() {
  const picks = PICKS.map((id) => PLACES.find((p) => p.id === id)).filter(Boolean) as Place[];
  const items = picks.length >= 4 ? picks : PLACES.slice(0, 6);
  const [lead, ...rest] = items;
  return (
    <section aria-labelledby="places-title" className="section-padding bg-background">
      <div className="container-main">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="label-accent">Places worth discovering</p>
            <h2 id="places-title" className="heading-section">
              Palaces, markets, <em className="text-gold-ink">schools and landmarks</em>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lead">{PLACES.length} places recorded across the seven towns, with more being documented.</p>
            <Link to="/explore/places" className="link-gold mt-4 text-sm text-foreground">
              All places of interest <ArrowRight size={14} aria-hidden />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Link to={lead.article ? `/library/${lead.article}` : lead.href} className="group relative block aspect-[4/3] overflow-hidden bg-[#0b1120] text-[#F5F0E7] lg:aspect-auto lg:h-full lg:min-h-[520px]">
              <ParallaxImage src={lead.image} alt={lead.name} className="absolute inset-0" imgClassName="transition duration-700 group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120] via-[#0b1120]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D9B25A]">{lead.category} · {lead.town}</p>
                <p className="mt-2 font-display text-[2.2rem] leading-none">{lead.name}</p>
                {lead.description && <p className="mt-3 max-w-lg text-sm text-white/70">{lead.description}</p>}
              </div>
            </Link>
          </Reveal>
          <ul className="grid grid-cols-2 gap-5 lg:col-span-5">
            {rest.slice(0, 4).map((p, i) => (
              <li key={p.id}>
                <Reveal delay={0.05 * i}>
                  <Link to={p.article ? `/library/${p.article}` : p.href} className="group block">
                    <div className="aspect-[4/3] overflow-hidden bg-surface">
                      <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.22em] text-gold-ink">{p.category} · {p.town}</p>
                    <p className="mt-1 flex items-start justify-between gap-2 font-display text-lg leading-tight text-foreground group-hover:text-gold-ink">
                      {p.name} <ArrowUpRight size={15} className="mt-1 shrink-0 text-gold-ink" aria-hidden />
                    </p>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
