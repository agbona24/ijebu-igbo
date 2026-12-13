import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { TOWNS } from "@/data/towns";
import { EASE } from "@/components/site/primitives";

/**
 * THE ROYAL HERITAGE EXPERIENCE
 *
 * An asymmetrical editorial cover. Left: the masthead statement.
 * Right: a framed "magazine cover" of the reigning Orimolusi, with a
 * smaller archival portrait of Oba Joel Adeboye (1947–1955) set against it
 * as a nod to the lineage. Behind everything, the gate of Aafin Orimolusi,
 * the palace, sits in deep shadow.
 */

const HEADLINE = [
  { text: "Seven Towns.", style: "" },
  { text: "Seven Obas.", style: "" },
  { text: "One Crown.", style: "italic text-gold-light" },
  { text: "One Story.", style: "" },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);
  const coverY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -50]);
  const insetY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -110]);

  const enter = (delay: number, y = 24) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1, delay, ease: EASE },
        };

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-royal text-ivory"
    >
      {/* ── Background: the palace gate, in shadow ───────────────────────── */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-20" aria-hidden>
        <motion.img
          src="/images/hero/aafin-orimolusi-palace-1448.webp"
          srcSet="/images/hero/aafin-orimolusi-palace-960.webp 960w, /images/hero/aafin-orimolusi-palace-1448.webp 1448w"
          sizes="100vw"
          alt=""
          className="h-full w-full object-cover object-[60%_45%] grayscale-[35%]"
          initial={reduce ? false : { scale: 1.14, opacity: 0 }}
          animate={{ scale: 1.03, opacity: 1 }}
          transition={{ duration: 2.4, ease: EASE }}
        />
      </motion.div>
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(23,21,19,0.9)_0%,rgba(23,21,19,0.82)_45%,rgba(23,21,19,0.97)_100%)] lg:bg-[linear-gradient(100deg,#171513_0%,rgba(23,21,19,0.95)_36%,rgba(23,21,19,0.74)_62%,rgba(23,21,19,0.9)_100%)]"
        aria-hidden
      />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-royal to-transparent" aria-hidden />

      {/* Vertical gold rule + running caption (desktop) */}
      <div className="pointer-events-none absolute left-6 top-32 bottom-28 hidden 2xl:flex flex-col items-center gap-4" aria-hidden>
        <motion.span
          className="w-px flex-1 origin-top bg-gradient-to-b from-transparent via-[hsl(var(--gold)/0.7)] to-transparent"
          initial={reduce ? false : { scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.6, delay: 0.4, ease: EASE }}
        />
        <span className="text-[10px] uppercase tracking-[0.5em] text-white/40 [writing-mode:vertical-rl] rotate-180">
          Orimolusi Kingdom · Ogun State
        </span>
      </div>

      {/* ── Composition ──────────────────────────────────────────────────── */}
      <div className="container-main relative grid flex-1 items-center gap-12 pt-28 pb-12 sm:pt-32 lg:grid-cols-12 lg:gap-8 lg:pb-16 lg:pt-36">
        {/* LEFT — masthead statement */}
        <div className="lg:col-span-7 xl:col-span-7">
          <motion.p {...enter(0.15, 12)} className="mb-7 flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.36em] text-gold-light sm:text-xs">
            <motion.span
              className="h-px w-12 origin-left bg-accent"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.1, delay: 0.3, ease: EASE }}
              aria-hidden
            />
            Discover Ijebu-Igbo
          </motion.p>

          <h1
            id="hero-title"
            className="heading-display text-[clamp(3rem,min(6.4vw,10.6vh),7rem)] text-ivory"
          >
            {HEADLINE.map((line, i) => (
              <span key={line.text} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block ${line.style}`}
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.1, delay: 0.35 + i * 0.12, ease: EASE }}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p {...enter(0.95)} className="mt-8 max-w-[34rem] text-base leading-relaxed text-white/72 sm:text-lg">
            Explore the history, royal institutions, cultural heritage and remarkable people of Ijebu-Igbo.
            Discover the stories that connect seven historic towns and preserve a remarkable legacy.
          </motion.p>

          <motion.div {...enter(1.1)} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <Link to="/heritage" className="btn-primary group">
              Explore our heritage
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
            <Link
              to="/towns"
              className="link-gold self-start py-3 text-ivory hover:text-gold-light sm:self-auto"
            >
              Discover the seven towns
            </Link>
          </motion.div>
        </div>

        {/* RIGHT — the royal cover */}
        <div className="relative lg:col-span-5 xl:col-span-5">
          <motion.figure style={{ y: coverY }} className="relative mx-auto w-full max-w-[440px] lg:ml-auto lg:mr-0">
            {/* offset gold frame */}
            <motion.span
              aria-hidden
              className="absolute -right-3 -top-3 bottom-3 left-3 border border-[hsl(var(--gold)/0.55)] sm:-right-5 sm:-top-5 sm:bottom-5 sm:left-5"
              initial={reduce ? false : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
              transition={{ duration: 1.6, delay: 0.9, ease: EASE }}
            />

            <motion.div
              className="relative aspect-[4/5] overflow-hidden bg-[#e9e6e1] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]"
              initial={reduce ? false : { clipPath: "inset(100% 0 0 0)" }}
              animate={{ clipPath: "inset(0% 0 0 0)" }}
              transition={{ duration: 1.4, delay: 0.25, ease: EASE }}
            >
              <motion.img
                src="/images/hero/orimolusi-portrait-800.webp"
                srcSet="/images/hero/orimolusi-portrait-480.webp 480w, /images/hero/orimolusi-portrait-800.webp 800w, /images/hero/orimolusi-portrait-1200.webp 1200w"
                sizes="(min-width: 1024px) 38vw, 90vw"
                width={800}
                height={1000}
                alt="His Royal Majesty Oba Lawrence Jaiyeoba Adebajo, the Orimolusi of Ijebu-Igbo, in white agbada with coral beads and a horsetail whisk"
                className="h-full w-full object-cover object-[50%_18%]"
                // @ts-expect-error fetchpriority is valid HTML but not yet in React 18 types
                fetchpriority="high"
                initial={reduce ? false : { scale: 1.16 }}
                animate={{ scale: 1 }}
                transition={{ duration: 2, delay: 0.25, ease: EASE }}
              />

              {/* Cover masthead */}
              <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4 sm:p-5">
                <span className="font-display text-lg font-semibold italic leading-none text-royal/80">Ijebu-Igbo</span>
                <span className="text-right text-[9px] font-semibold uppercase leading-tight tracking-[0.3em] text-royal/65">
                  The Orimolusi
                  <br />
                  Ojuromi VI
                </span>
              </div>

              {/* Caption plate */}
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-royal via-royal/90 to-transparent px-5 pb-5 pt-16 sm:px-6 sm:pb-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-light">
                  His Royal Majesty · Reigning since 2022
                </p>
                <p className="mt-2 font-display text-[1.6rem] font-semibold leading-[1.05] text-ivory sm:text-[1.85rem]">
                  Oba Lawrence Jaiyeoba Adebajo
                </p>
                <div className="mt-3 flex items-center justify-between gap-4">
                  <p className="text-xs text-white/65">The Orimolusi of Ijebu-Igbo</p>
                  <Link
                    to="/heritage/orimolusi/jaiyeoba-adebajo"
                    className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light hover:text-ivory"
                  >
                    Profile <ArrowUpRight size={13} aria-hidden />
                    <span className="sr-only"> of Oba Lawrence Jaiyeoba Adebajo</span>
                  </Link>
                </div>
              </figcaption>
            </motion.div>
          </motion.figure>

          {/* Archival inset: the lineage */}
          <motion.figure
            style={{ y: insetY }}
            className="absolute -left-4 bottom-[18%] hidden w-[150px] lg:block xl:-left-14 xl:w-[170px]"
            initial={reduce ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 1.25, ease: EASE }}
          >
            <Link to="/heritage/orimolusi/adeboye" className="group block">
              <div className="aspect-[4/5] overflow-hidden border-[5px] border-ivory bg-ivory shadow-[0_24px_50px_-20px_rgba(0,0,0,0.9)]">
                <img
                  src="/images/hero/oba-adeboye-320.webp"
                  srcSet="/images/hero/oba-adeboye-320.webp 320w, /images/hero/oba-adeboye-640.webp 640w"
                  sizes="170px"
                  width={320}
                  height={382}
                  alt="Archival photograph of Late Oba Joel Adeboye, Orimolusi 1947–1955"
                  className="h-full w-full object-cover object-top grayscale transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <figcaption className="mt-3">
                <span className="block text-[9px] font-semibold uppercase tracking-[0.28em] text-gold-light">The lineage</span>
                <span className="mt-1 block font-display text-[15px] leading-tight text-ivory">Oba Joel Adeboye</span>
                <span className="block text-[11px] text-white/55">Orimolusi, 1947–1955</span>
              </figcaption>
            </Link>
          </motion.figure>
        </div>
      </div>

      {/* ── Contents strip: the seven towns ──────────────────────────────── */}
      <motion.nav
        aria-label="The seven towns"
        {...enter(1.35, 0)}
        className="relative border-t border-white/10 bg-royal/40 backdrop-blur-[2px]"
      >
        <div className="container-main flex items-stretch">
          <p className="hidden shrink-0 items-center pr-8 text-[10px] font-semibold uppercase tracking-[0.32em] text-white/45 md:flex">
            The Seven Towns
          </p>
          <ul className="scrollbar-hide -mx-5 flex flex-1 snap-x overflow-x-auto px-5 md:mx-0 md:px-0 lg:justify-between">
            {TOWNS.map((t) => (
              <li key={t.key} className="snap-start shrink-0">
                <Link
                  to={t.slug}
                  className="group flex items-baseline gap-2 border-l border-white/10 px-4 py-5 first:border-l-0 md:px-5"
                >
                  <span className="text-[10px] font-semibold tracking-[0.2em] text-gold">{t.numeral}</span>
                  <span className="whitespace-nowrap font-display text-lg text-white/80 transition-colors group-hover:text-gold-light">
                    {t.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </motion.nav>
    </section>
  );
}
