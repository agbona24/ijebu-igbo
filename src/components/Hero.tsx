import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TOWNS } from "@/data/towns";
import { HERO_ART } from "@/config/hero";
import { EASE } from "@/components/site/primitives";

/**
 * HOME HERO: a scroll-driven 3D banner.
 *
 * A tall section holds a sticky, full-height stage in CSS 3D space
 * (perspective + translateZ, no WebGL, no extra libraries). Scrolling moves
 * a camera through it:
 *
 *   Act I   "Seven Towns. One Kingdom. A Living Heritage." over the sunset banner.
 *   Travel  The headline flies past the camera, embers drift by on their own
 *           depth planes, the sun's light swells and the camera pushes in.
 *   Act II  The seven towns light up one by one, ending on
 *           "One Crown. One Story."
 *
 * On desktop the scene also tilts gently with the pointer. Only transform and
 * opacity animate. With prefers-reduced-motion the stage is not pinned and
 * Act I renders as a still banner. Artwork lives in src/config/hero.ts.
 */

const HEADLINE = [
  { text: "Seven Towns.", gold: false },
  { text: "One Kingdom.", gold: false },
  { text: "A Living Heritage.", gold: true },
];

/** Fixed positions so the embers render the same on server and client. */
const EMBERS = [
  [8, 22, -900, 3], [18, 70, -400, 2], [27, 38, -1400, 4], [36, 84, -200, 2], [44, 16, -1100, 3],
  [52, 58, -650, 2], [61, 30, -1700, 5], [69, 76, -300, 2], [76, 12, -1250, 3], [83, 46, -500, 2],
  [91, 68, -950, 4], [96, 26, -1500, 3], [14, 52, -1800, 4], [57, 88, -800, 3], [33, 62, -350, 2],
] as const;

function useIsDesktop() {
  const query = "(min-width: 1024px)";
  const [match, setMatch] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return match;
}

/** Hide a layer from pointer and keyboard while it is faded out. */
const useVisibility = (p: MotionValue<number>, from: number, to: number) =>
  useTransform(p, (v) => (v >= from && v <= to ? "visible" : "hidden"));

function Ember({ e, p }: { e: (typeof EMBERS)[number]; p: MotionValue<number> }) {
  const [left, top, z0, size] = e;
  const z = useTransform(p, [0, 1], [z0, z0 + 1500]);
  const opacity = useTransform(z, [z0, z0 + 250, 300, 650], [0, 0.9, 0.9, 0]);
  return (
    <motion.span
      aria-hidden
      className="absolute rounded-full bg-[#ffd27a] shadow-[0_0_12px_3px_rgba(255,190,90,0.55)]"
      style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, z, opacity }}
    />
  );
}

function TownLine({ town, i, p }: { town: (typeof TOWNS)[number]; i: number; p: MotionValue<number> }) {
  const start = 0.5 + i * 0.045;
  const opacity = useTransform(p, [start, start + 0.04], [0.25, 1]);
  const x = useTransform(p, [start, start + 0.04], [-14, 0]);
  return (
    <motion.li style={{ opacity, x }}>
      <Link to={town.slug} className="group flex items-baseline gap-3 py-[0.16em] lg:gap-5">
        <span className="w-7 shrink-0 text-[10px] font-semibold tracking-[0.2em] text-[#E9B949] lg:w-10 lg:text-xs">{town.numeral}</span>
        <span className="font-display text-[clamp(1.1rem,3.3vh,1.6rem)] font-semibold md:text-[clamp(1.3rem,4.4vh,2.6rem)] leading-[1.05] text-white transition-colors group-hover:text-[#E9B949]">
          {town.name}
        </span>
      </Link>
    </motion.li>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;
  const desktop = useIsDesktop();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Smooth the camera so wheel steps glide instead of jumping.
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.35 });
  const still = useMotionValue(0);
  const p = reduce ? still : smooth;

  /* Pointer tilt (desktop only) */
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const tiltX = useSpring(px, { stiffness: 60, damping: 18 });
  const tiltY = useSpring(py, { stiffness: 60, damping: 18 });
  const sceneRY = useTransform(tiltX, [-1, 1], [-2.2, 2.2]);
  const sceneRX = useTransform(tiltY, [-1, 1], [1.6, -1.6]);
  const textX = useTransform(tiltX, [-1, 1], [10, -10]);
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || !desktop || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width) * 2 - 1);
    py.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  /* Camera push into the banner */
  const bgScale = useTransform(p, [0, 1], [1, desktop ? 1.38 : 1.28]);
  const bgZ = useTransform(p, [0, 1], [-60, 0]);
  const glowOpacity = useTransform(p, [0, 0.5, 1], [0.35, 0.8, 0.5]);
  const glowScale = useTransform(p, [0, 1], [1, 1.6]);

  /* Act I: the headline flies through the camera */
  const headZ = useTransform(p, [0, 0.36], [0, 620]);
  const headOpacity = useTransform(p, [0.04, 0.28], [1, 0]);
  const headVis = useVisibility(p, 0, 0.3);
  const cueOpacity = useTransform(p, [0, 0.06], [1, 0]);

  /* Act II: a veil gathers on the left and the seven towns light up */
  const veil = useTransform(p, [0.32, 0.5], [0, 1]);
  const act2Opacity = useTransform(p, [0.4, 0.52], [0, 1]);
  const act2Z = useTransform(p, [0.4, 0.55], [-260, 0]);
  const act2Vis = useVisibility(p, 0.4, 1.01);
  const finaleOpacity = useTransform(p, [0.84, 0.92], [0, 1]);
  const finaleY = useTransform(p, [0.84, 0.92], [18, 0]);
  const rail = useTransform(p, [0, 1], [0, 1]);

  const enter = (delay: number, y = 24) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, delay, ease: EASE } };

  const wideSrcSet = HERO_ART.wide.map((s) => `${s.src} ${s.width}w`).join(", ");

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className={`relative bg-[#0b0f1c] text-white ${reduce ? "" : "h-[230svh] lg:h-[270vh]"}`}
    >
      <div
        onPointerMove={onPointerMove}
        className={`${reduce ? "relative" : "sticky top-0"} isolate h-[100svh] min-h-[600px] overflow-hidden [perspective:1100px]`}
      >
        <motion.div
          style={{ rotateY: sceneRY, rotateX: sceneRX }}
          className="absolute inset-0 [transform-style:preserve-3d]"
        >
          {/* ── Banner ─────────────────────────────────────────────────── */}
          <motion.div
            aria-hidden={false}
            style={{
              scale: bgScale,
              z: bgZ,
              transformOrigin: desktop ? HERO_ART.focus.desktop : HERO_ART.focus.mobile,
            }}
            className="absolute -inset-[2%] will-change-transform"
          >
            <picture>
              <source media="(max-width: 767px)" srcSet={HERO_ART.portrait} />
              <motion.img
                src={HERO_ART.wide[1].src}
                srcSet={wideSrcSet}
                sizes="106vw"
                alt={HERO_ART.alt}
                width={1774}
                height={887}
                className="h-full w-full object-cover object-[50%_30%] md:object-[42%_30%]"
                // @ts-expect-error fetchpriority is valid HTML but not yet in React 18 types
                fetchpriority="high"
                initial={reduce ? false : { opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.8, ease: EASE }}
              />
            </picture>
          </motion.div>

          {/* Light: the sun's glow swells as the camera moves in */}
          <motion.div
            aria-hidden
            style={{ opacity: glowOpacity, scale: glowScale, z: 120, left: HERO_ART.sun.x, top: HERO_ART.sun.y }}
            className="pointer-events-none absolute hidden h-[70vh] w-[70vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,196,96,0.55)_0%,rgba(255,160,60,0.18)_35%,transparent_68%)] mix-blend-screen md:block"
          />

          {/* Embers on their own depth planes */}
          {!reduce && EMBERS.map((e, i) => <Ember key={i} e={e} p={p} />)}
        </motion.div>

        {/* Legibility: night sky on the left, ground to the next section */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(11,15,28,0.55)_0%,rgba(11,15,28,0.05)_26%,rgba(11,15,28,0.55)_48%,rgba(11,15,28,0.92)_68%,rgba(11,15,28,0.97)_100%)] md:bg-[linear-gradient(90deg,rgba(11,15,28,0.82)_0%,rgba(11,15,28,0.55)_30%,rgba(11,15,28,0)_55%)]"
        />
        <motion.div
          aria-hidden
          style={{ opacity: veil }}
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgba(11,15,28,0.96)_0%,rgba(11,15,28,0.7)_45%,transparent_75%)] md:bg-[linear-gradient(90deg,rgba(11,15,28,0.95)_0%,rgba(11,15,28,0.75)_35%,transparent_62%)]"
        />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-royal to-transparent" />

        {/* ── Copy ─────────────────────────────────────────────────────── */}
        <div className="absolute inset-0 [perspective:1100px]">
          <div className="container-main grid h-full [transform-style:preserve-3d]">
            <motion.div
              style={{ x: textX }}
              className="grid self-end pb-24 [transform-style:preserve-3d] sm:pb-28 md:self-center md:pb-0 md:pt-20"
            >
              {/* Act I */}
              <motion.div
                style={{ z: headZ, opacity: headOpacity, visibility: headVis }}
                className="[grid-area:1/1] self-center will-change-transform md:max-w-[min(44rem,52vw)]"
              >
                <motion.p
                  {...enter(0.15, 12)}
                  className="mb-5 hidden items-center gap-4 text-[11px] font-medium sm:flex uppercase tracking-[0.38em] text-[#E9B949] sm:text-sm lg:mb-7"
                >
                  <span className="h-px w-10 bg-[#E9B949]/80 sm:w-16" aria-hidden />
                  Ijebu-Igbo Heritage
                  <span className="h-px w-10 bg-[#E9B949]/80 sm:w-16" aria-hidden />
                </motion.p>

                <h1
                  id="hero-title"
                  className="font-display text-[clamp(2.4rem,min(4.4vw,8vh),5rem)] font-bold leading-[1.02] sm:leading-[0.98] tracking-[-0.01em] text-white [text-shadow:0_2px_30px_rgba(0,0,0,0.35)]"
                >
                  {HEADLINE.map((line, i) => (
                    <span key={line.text} className="block overflow-hidden pb-[0.05em]">
                      <motion.span
                        className={`block ${line.gold ? "text-[#E9B949]" : ""}`}
                        initial={reduce ? false : { y: "105%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 1.1, delay: 0.3 + i * 0.13, ease: EASE }}
                      >
                        {line.text}
                      </motion.span>
                    </span>
                  ))}
                </h1>

                <p
                  className="mt-4 max-w-[31rem] lg:max-w-[23rem] xl:max-w-[31rem] font-display text-[1.05rem] leading-snug text-white/90 sm:text-xl lg:mt-7 lg:text-[1.4rem]"
                >
                  A digital repository preserving the history, culture and identity of Ijebu-Igbo: its royal
                  institution, its seven towns and the people who carry them forward.
                </p>

                <motion.div {...enter(1.05)} className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 sm:gap-y-4 lg:mt-9 lg:flex-col lg:items-start">
                  <Link
                    to="/explore/towns"
                    className="group inline-flex w-full items-center justify-center gap-3 rounded-full border border-[#E9B949] bg-[#E9B949] px-7 py-3.5 text-xs font-semibold uppercase sm:w-auto sm:gap-4 tracking-[0.26em] text-[#0b0f1c] transition-colors hover:bg-transparent hover:text-[#E9B949] sm:text-sm"
                  >
                    Discover the Seven Towns
                    <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </Link>
                  <Link
                    to="/contribute"
                    className="link-gold py-2 text-xs uppercase tracking-[0.22em] text-white hover:text-[#E9B949] sm:text-sm"
                  >
                    Contribute to the archive
                  </Link>
                </motion.div>
              </motion.div>

              {/* Act II */}
              {!reduce && (
                <motion.div
                  style={{ opacity: act2Opacity, z: act2Z, visibility: act2Vis }}
                  className="[grid-area:1/1] self-end will-change-transform md:self-center"
                >
                  <p className="mb-4 flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.38em] text-[#E9B949] sm:text-xs lg:mb-6">
                    <span className="h-px w-12 bg-[#E9B949]/80" aria-hidden />
                    Seven Towns · Seven Obas
                  </p>
                  <ol aria-label="The seven towns" className="grid grid-cols-2 gap-x-6 md:block">
                    {TOWNS.map((town, i) => (
                      <TownLine key={town.key} town={town} i={i} p={p} />
                    ))}
                  </ol>
                  <motion.div style={{ opacity: finaleOpacity, y: finaleY }} className="mt-5 lg:mt-8">
                    <p className="font-display text-[clamp(1.7rem,4.4vh,2.6rem)] font-semibold italic leading-tight text-[#E9B949]">
                      One Crown. One Story.
                    </p>
                    <Link to="/royal/obas" className="link-gold mt-3 inline-block py-1 text-sm text-white hover:text-[#E9B949]">
                      Meet the Seven Obas
                    </Link>
                  </motion.div>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>

        {/* ── Scroll rail + cue ─────────────────────────────────────────── */}
        {!reduce && (
          <>
            <div className="pointer-events-none absolute bottom-20 left-5 top-28 hidden w-px bg-white/10 xl:block" aria-hidden>
              <motion.span style={{ scaleY: rail }} className="block h-full w-px origin-top bg-[#E9B949]" />
            </div>
            <motion.div
              style={{ opacity: cueOpacity }}
              className="pointer-events-none absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-white/60"
              aria-hidden
            >
              Scroll
              <span className="h-8 w-px animate-pulse bg-gradient-to-b from-white/70 to-transparent" />
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
}
