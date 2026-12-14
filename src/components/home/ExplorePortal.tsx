import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { EXPLORE } from "@/data/topics";
import { Img, Reveal } from "@/components/site/primitives";

/**
 * The front door to the whole portal, straight after the hero: every topic
 * the site covers, each with its own home.
 */
export default function ExplorePortal() {
  return (
    <section aria-labelledby="explore-title" className="relative bg-royal pb-20 pt-16 text-ivory sm:pb-24 sm:pt-20">
      <div className="container-main">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="label-accent on-dark">Explore Ijebu-Igbo</p>
            <h2 id="explore-title" className="heading-section text-ivory">
              Royalty, towns, culture, people, <span className="italic text-gold-light">and much more</span>
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-white/65 lg:col-span-4 lg:col-start-9">
            Everything the archive holds about the kingdom, its seven towns and its people, in one place. Choose where to begin.
          </p>
        </Reveal>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {EXPLORE.map((t, i) => (
            <li key={t.key}>
              <Reveal delay={0.04 * (i % 4)} className="h-full">
                <Link
                  to={t.href}
                  className="group relative flex aspect-[3/4] h-full flex-col justify-end overflow-hidden bg-charcoal sm:aspect-[4/5]"
                >
                  <Img
                    src={t.image}
                    alt=""
                    position={t.imagePosition}
                    className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-[1.2s] ease-weighted group-hover:scale-[1.06] group-hover:opacity-95"
                  />
                  <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,21,19,0)_30%,rgba(23,21,19,0.92)_100%)]" aria-hidden />
                  <span className="absolute left-4 top-4 text-[10px] font-semibold tracking-[0.24em] text-gold-light sm:left-5 sm:top-5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {t.documenting && (
                    <span className="absolute right-3 top-3 border border-[hsl(var(--gold)/0.5)] bg-royal/60 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-gold-light backdrop-blur-sm">
                      Growing
                    </span>
                  )}
                  <span className="relative p-4 sm:p-5">
                    <span className="flex items-start justify-between gap-3">
                      <span className="font-display text-[1.3rem] font-semibold leading-[1.1] text-ivory sm:text-[1.6rem]">{t.label}</span>
                      <ArrowUpRight size={18} className="mt-1 shrink-0 text-gold-light transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </span>
                    <span className="mt-2 hidden text-[13px] leading-snug text-white/65 sm:block">{t.blurb}</span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
