import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "./gsap";
import AnimatedHeritageMap from "./AnimatedHeritageMap";
import { TOWNS } from "@/data/towns";

const keyOf = (slug: string) => slug.replace("/towns/", "");

/** Section B: the seven towns on an illustrative map; hover, tap or tab to a town. */
export default function TownsExplorer() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState("oke-sopen");
  const town = TOWNS.find((t) => keyOf(t.slug) === active) ?? TOWNS[0];

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.set(".hm-outline, .hm-route, .hm-contour-line", { strokeDasharray: 1, strokeDashoffset: 1 });
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 65%", once: true } });
      tl.to(".hm-outline", { strokeDashoffset: 0, duration: 1.4, ease: "power1.inOut" })
        .to(".hm-contour-line", { strokeDashoffset: 0, duration: 1.1, stagger: 0.12 }, 0.2)
        .from(".hm-town", { scale: 0, opacity: 0, duration: 0.5, stagger: 0.07, ease: "back.out(2)" }, 0.7)
        .to(".hm-route", { strokeDashoffset: 0, duration: 0.9, stagger: 0.07 }, 1);
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="towns-title" className="relative overflow-hidden bg-[#0b1120] py-20 text-[#F5F0E7] sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,#1c2742_0%,transparent_60%)]" aria-hidden />
      <div className="container-main relative grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="mb-4 flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.32em] text-[#D9B25A]">
            <span className="h-px w-10 bg-[#D9B25A]" aria-hidden /> The Seven Towns
          </p>
          <h2 id="towns-title" className="font-display text-[clamp(2.4rem,4vw,4rem)] leading-[1] text-[#F5F0E7]">
            One crown, <em className="text-[#D9B25A]">seven towns</em>
          </h2>
          <p className="mt-4 max-w-lg text-sm text-white/60">Choose a town on the map to meet it.</p>
          <div className="mt-6">
            <AnimatedHeritageMap interactive active={active} onSelect={setActive} />
          </div>
        </div>

        <div className="lg:col-span-5" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.article
              key={town.key}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="border border-white/10 bg-white/[0.03]"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#121a2b]">
                <img src={town.image} alt={town.imageAlt} loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: town.imagePosition }} />
              </div>
              <div className="p-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D9B25A]">
                  {town.numeral} · {town.oba.title}
                </p>
                <h3 className="mt-2 font-display text-[2.2rem] leading-none">{town.name}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-white/70">{town.tagline}</p>
                <Link to={town.slug} className="mt-6 inline-flex items-center gap-2 border-b border-[#D9B25A]/60 pb-1 text-xs font-semibold uppercase tracking-[0.22em] hover:text-[#D9B25A]">
                  Visit {town.name} <ArrowRight size={14} aria-hidden />
                </Link>
              </div>
            </motion.article>
          </AnimatePresence>
          <ul className="mt-5 flex flex-wrap gap-2">
            {TOWNS.map((t) => (
              <li key={t.key}>
                <button
                  type="button"
                  onClick={() => setActive(keyOf(t.slug))}
                  aria-pressed={keyOf(t.slug) === active}
                  className={
                    keyOf(t.slug) === active
                      ? "rounded-full bg-[#D9B25A] px-3.5 py-1.5 text-xs text-[#0b1120]"
                      : "rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-white/70 hover:text-white"
                  }
                >
                  {t.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
