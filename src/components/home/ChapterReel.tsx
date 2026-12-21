import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CHAPTERS, ROMAN } from "@/data/chapters";
import { Reveal } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

/**
 * "The film of a kingdom": the archive's chapters as a scrolling reel.
 * A sticky screen (letterboxed, slow push-in, film grain) changes scene as each
 * chapter passes the centre of the viewport. On small screens each chapter is
 * its own frame.
 */
export default function ChapterReel() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    rows.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  const current = CHAPTERS[active];

  return (
    <section aria-labelledby="chapters-title" className="grain relative bg-royal text-ivory">
      <div className="container-main relative z-10 pt-20 sm:pt-28">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="label-accent on-dark justify-center">The Film of a Kingdom</p>
          <h2 id="chapters-title" className="heading-section text-ivory">
            Fifteen chapters, <span className="italic text-gold-light">and more to come</span>
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-white/65 sm:text-base">
            From the first hunting camps to the schools and hospitals of today. Scroll through the story of Ijebu-Igbo,
            chapter by chapter.
          </p>
        </Reveal>
      </div>

      <div className="container-main relative z-10 pb-20 pt-12 sm:pb-28 lg:grid lg:grid-cols-12 lg:gap-14">
        {/* The screen (desktop) */}
        <div className="hidden lg:col-span-6 lg:block">
          <div className="sticky top-24">
            <div className="relative aspect-[16/11] overflow-hidden bg-black shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
              <AnimatePresence mode="sync">
                <motion.img
                  key={current.image}
                  src={current.image}
                  alt=""
                  aria-hidden
                  style={{ objectPosition: current.imagePosition ?? "50% 50%" }}
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={{ opacity: 0, scale: reduce ? 1 : 1.12 }}
                  animate={{ opacity: 0.92, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ opacity: { duration: 0.9 }, scale: { duration: 6, ease: "easeOut" } }}
                />
              </AnimatePresence>
              <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.65)_100%)]" aria-hidden />
              {/* letterbox bars */}
              <span className="absolute inset-x-0 top-0 h-[9%] bg-black" aria-hidden />
              <span className="absolute inset-x-0 bottom-0 h-[16%] bg-gradient-to-t from-black via-black/90 to-black/0" aria-hidden />
              <span className="absolute left-5 top-[11%] text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-light">
                Chapter {ROMAN[active]}
              </span>
              <span className="absolute right-5 top-[11%] text-[10px] font-semibold tracking-[0.3em] text-white/55">
                {String(active + 1).padStart(2, "0")} / {String(CHAPTERS.length).padStart(2, "0")}
              </span>
              <p className="absolute inset-x-6 bottom-[4%] text-center font-display text-lg italic text-ivory sm:text-xl" aria-live="polite">
                {current.title}
              </p>
            </div>
            {/* film-strip progress */}
            <div className="mt-4 flex gap-1.5" aria-hidden>
              {CHAPTERS.map((c, i) => (
                <span key={c.title} className={cn("h-1 flex-1 transition-colors duration-500", i <= active ? "bg-gold" : "bg-white/15")} />
              ))}
            </div>
          </div>
        </div>

        {/* The chapters */}
        <ol className="lg:col-span-6">
          {CHAPTERS.map((c, i) => (
            <li
              key={c.title}
              data-i={i}
              ref={(el) => (rows.current[i] = el)}
              className="border-t border-white/10 last:border-b"
            >
              <Link
                to={c.href}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "group block py-7 transition-opacity duration-500 lg:flex lg:min-h-[17vh] lg:items-center",
                  i === active ? "lg:opacity-100" : "lg:opacity-45 lg:hover:opacity-80",
                )}
              >
                <div className="w-full">
                  {/* mobile frame */}
                  <div className="relative mb-5 aspect-[16/9] overflow-hidden bg-black lg:hidden">
                    <img
                      src={c.image}
                      alt=""
                      loading="lazy"
                      style={{ objectPosition: c.imagePosition ?? "50% 50%" }}
                      className="h-full w-full object-cover opacity-90"
                    />
                    <span className="absolute inset-x-0 top-0 h-[7%] bg-black" aria-hidden />
                    <span className="absolute inset-x-0 bottom-0 h-[7%] bg-black" aria-hidden />
                  </div>
                  <div className="flex items-start gap-5">
                    <span className="w-12 shrink-0 font-display text-2xl text-gold-light sm:w-14 sm:text-3xl">{ROMAN[i]}</span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-xl leading-tight text-ivory transition-colors group-hover:text-gold-light sm:text-2xl">
                        {c.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-snug text-white/60">{c.line}</p>
                      {c.documenting && (
                        <span className="mt-3 inline-block border border-[hsl(var(--gold)/0.5)] px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                          Being documented · contribute
                        </span>
                      )}
                    </div>
                    <ArrowUpRight size={18} className="mt-1 shrink-0 text-gold transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </div>
                </div>
              </Link>
            </li>
          ))}
          <li className="border-b border-white/10 py-8 text-center font-display text-lg italic text-white/50 lg:text-left">
            …and many more chapters to come.
          </li>
        </ol>
      </div>
    </section>
  );
}
