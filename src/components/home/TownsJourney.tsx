import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, Crown } from "lucide-react";
import { Img } from "@/components/site/primitives";
import { TOWNS, type Town } from "@/data/towns";
import { cn } from "@/lib/utils";

/**
 * SEVEN TOWNS, ONE KINGDOM: a horizontal journey through the towns.
 *
 * Desktop: a tall section pins a full-height stage while the scroll position
 * slides a film-strip of towns sideways, each photograph drifting slightly
 * against the motion. Touch screens and reduced-motion get a native
 * scroll-snap strip instead (no pinning, nothing hijacked).
 * Every town links to its own detail page.
 */

/** Different frame proportions keep the strip from reading as a row of cards. */
const FRAMES = [
  "aspect-[4/5] h-[62vh]",
  "aspect-[1/1] h-[50vh] self-end",
  "aspect-[3/4] h-[66vh]",
  "aspect-[5/4] h-[46vh] self-end",
  "aspect-[4/5] h-[60vh]",
  "aspect-[1/1] h-[52vh] self-end",
  "aspect-[3/4] h-[64vh]",
];

function useIsWide() {
  const query = "(min-width: 1024px) and (hover: hover)";
  const [match, setMatch] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return match;
}

function Panel({ town, i, x, pinned }: { town: Town; i: number; x?: MotionValue<number>; pinned: boolean }) {
  // The photograph drifts against the strip's motion.
  const rest = useMotionValue(0);
  // Coverflow: each frame swings on its vertical axis by its distance from
  // the centre of the screen, and settles flat as it arrives.
  const li = useRef<HTMLLIElement>(null);
  const centre = useRef(0);
  useEffect(() => {
    if (!pinned) return;
    const measure = () => {
      const el = li.current;
      if (el) centre.current = el.offsetLeft + el.offsetWidth * 0.32;
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [pinned]);
  const offset = (v: number) => {
    const vw = typeof window === "undefined" ? 1440 : window.innerWidth;
    return Math.max(-1, Math.min(1, (centre.current + v - vw / 2) / vw));
  };
  const rotateY = useTransform(x ?? rest, (v) => (pinned ? offset(v) * -34 : 0));
  const scale = useTransform(x ?? rest, (v) => (pinned ? 1 - Math.abs(offset(v)) * 0.1 : 1));
  // The photograph drifts against the strip, relative to its own frame.
  const drift = useTransform(x ?? rest, (v) => (pinned ? offset(v) * -36 : 0));
  const shade = useTransform(x ?? rest, (v) => (pinned ? Math.min(0.55, Math.abs(offset(v)) * 0.7) : 0));
  return (
    <li
      ref={li}
      className={cn(
        "relative flex shrink-0 items-center gap-6 lg:gap-10",
        pinned ? "h-full" : "w-full snap-center px-5 sm:w-[60vw] sm:px-0",
        !pinned && "flex-col items-stretch",
      )}
    >
      <motion.div
        style={pinned ? { rotateY, scale, transformPerspective: 1300 } : undefined}
        className={cn("relative shrink-0 shadow-[0_50px_90px_-40px_rgba(0,0,0,0.9)] will-change-transform", pinned ? FRAMES[i % FRAMES.length] : "aspect-[4/5]")}
      >
      <Link
        to={town.slug}
        tabIndex={-1}
        aria-hidden
        className="group relative block h-full w-full overflow-hidden bg-charcoal"
      >
        <motion.div style={{ x: drift }} className="absolute -inset-x-[8%] inset-y-0">
          <Img
            src={town.image}
            alt=""
            position={town.imagePosition}
            crop={town.imageCrop}
            className="transition-transform duration-[1.4s] ease-weighted group-hover:scale-[1.05]"
          />
        </motion.div>
        <span className="absolute inset-0 bg-gradient-to-t from-royal/70 via-transparent to-transparent" aria-hidden />
        {pinned && <motion.span style={{ opacity: shade }} className="absolute inset-0 bg-royal" aria-hidden />}
        <span className="absolute inset-0 ring-1 ring-inset ring-[hsl(var(--gold)/0.25)]" aria-hidden />
      </Link>
      </motion.div>

      <div className={cn("relative", pinned ? "w-[24vw] max-w-sm" : "")}>
        <span
          aria-hidden
          className="pointer-events-none block font-display text-[clamp(4rem,9vw,8rem)] font-medium italic leading-[0.8] text-transparent [-webkit-text-stroke:1px_hsl(var(--gold)/0.55)]"
        >
          {town.numeral}
        </span>
        <p className="mt-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
          <Crown size={12} aria-hidden /> {town.institution}
        </p>
        <h3 className="mt-3 font-display text-[clamp(2rem,3vw,3.2rem)] font-semibold leading-[1.02] text-ivory">
          <Link to={town.slug} className="transition-colors hover:text-gold-light">
            {town.name}
          </Link>
        </h3>
        <p className="mt-3 font-display text-lg italic leading-snug text-white/80">{town.tagline}</p>
        <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-white/60">{town.history}</p>
        <Link to={town.slug} className="link-gold mt-5 text-ivory hover:text-gold-light">
          Explore {town.name} <ArrowRight size={14} aria-hidden />
        </Link>
      </div>
    </li>
  );
}

function Intro({ pinned }: { pinned: boolean }) {
  return (
    <li className={cn("shrink-0", pinned ? "flex h-full w-[34vw] max-w-xl flex-col justify-center pr-6" : "px-5 pb-10")}>
      <p className="label-accent on-dark">The Seven Towns</p>
      <h2 id="towns-title" className="heading-section text-ivory">
        Seven towns, <span className="italic text-gold-light">one kingdom</span>
      </h2>
      <p className="mt-6 max-w-md text-[15px] leading-relaxed text-white/70 sm:text-base">
        Five hunting camps became the founding towns of Ijebu-Igbo; two more have since been raised to Obaship. Each keeps
        its own Oba, chiefs, quarters and memory, and all stand under the Orimolusi.
      </p>
      <Link to="/explore/towns" className="link-gold mt-7 self-start text-gold-light">
        All seven towns <ArrowRight size={14} aria-hidden />
      </Link>
      {pinned && (
        <p aria-hidden className="mt-12 flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] text-white/40">
          Scroll <span className="h-px w-16 bg-gradient-to-r from-white/50 to-transparent" />
        </p>
      )}
    </li>
  );
}

export default function TownsJourney() {
  const reduce = useReducedMotion() ?? false;
  const wide = useIsWide();
  const pinned = wide && !reduce;

  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    if (!pinned || !track.current) return;
    const measure = () => {
      const t = track.current;
      if (t) setDistance(Math.max(0, t.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pinned]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  const bar = useTransform(smooth, [0, 1], [0, 1]);

  if (!pinned) {
    return (
      <section aria-labelledby="towns-title" className="grain relative overflow-hidden bg-royal py-20 text-ivory">
        <ul className="scrollbar-hide flex snap-x snap-mandatory flex-col gap-10 overflow-x-auto sm:flex-row sm:gap-8 sm:px-5 sm:pb-4">
          <Intro pinned={false} />
          {TOWNS.map((town, i) => (
            <Panel key={town.key} town={town} i={i} pinned={false} />
          ))}
        </ul>
        <div className="container-main mt-10 sm:hidden">
          <Link to="/explore/towns" className="link-gold text-gold-light">
            All seven towns <ArrowRight size={14} aria-hidden />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={section}
      aria-labelledby="towns-title"
      style={{ height: `calc(100vh + ${distance}px)` }}
      className="grain relative bg-royal text-ivory"
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <motion.ul
          ref={track}
          style={{ x }}
          className="flex h-[78vh] items-center gap-[7vw] pl-[max(2rem,calc((100vw-80rem)/2+2rem))] pr-[14vw] will-change-transform"
        >
          <Intro pinned />
          {TOWNS.map((town, i) => (
            <Panel key={town.key} town={town} i={i} x={x} pinned />
          ))}
        </motion.ul>
        <div aria-hidden className="absolute inset-x-10 bottom-8 h-px bg-white/10">
          <motion.span style={{ scaleX: bar }} className="block h-full origin-left bg-[hsl(var(--gold))]" />
        </div>
      </div>
    </section>
  );
}
