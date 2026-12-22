import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DISCOVER, type Discover } from "@/data/discover";
import { EASE, Reveal } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

/**
 * DISCOVER IJEBU-IGBO: a 3D panorama.
 *
 * Fifteen image panels stand on the inside of a cylinder. The section pins and
 * scrolling turns the cylinder, bringing each side of Ijebu-Igbo to the front
 * while the others curve away into the dark. The panel in front is described
 * below the ring. CSS 3D only. Touch screens and reduced motion get a
 * swipeable strip instead.
 */

const N = DISCOVER.length;
const STEP = 360 / N;
const PANEL_W = 250;
const RADIUS = Math.round(PANEL_W / 2 / Math.tan(Math.PI / N)) + 24;

function useWide() {
  const q = "(min-width: 1024px) and (hover: hover)";
  const [m, setM] = useState(() => typeof window !== "undefined" && window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setM(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return m;
}

const Badge = () => (
  <span className="inline-block border border-[hsl(var(--gold)/0.55)] px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-gold-light">
    Being documented · contribute
  </span>
);

function Panel({ item, i, turn }: { item: Discover; i: number; turn: MotionValue<number> }) {
  // How far this panel is from the front, in degrees (-180..180).
  const angle = useTransform(turn, (t) => ((((i * STEP + t) % 360) + 540) % 360) - 180);
  const dim = useTransform(angle, (a) => Math.min(0.82, (Math.abs(a) / 80) * 0.82));
  const glow = useTransform(angle, (a) => Math.max(0, 1 - Math.abs(a) / 14));
  return (
    <Link
      to={item.href}
      aria-label={item.title}
      className="group absolute left-0 top-0 block overflow-hidden bg-black [backface-visibility:hidden]"
      style={{
        width: PANEL_W,
        height: PANEL_W * 1.32,
        transform: `rotateY(${i * STEP}deg) translateZ(${RADIUS}px) translate(-50%, -50%)`,
        transformOrigin: "0 0",
      }}
    >
      <img
        src={item.image}
        alt=""
        loading="lazy"
        style={{ objectPosition: item.imagePosition ?? "50% 50%" }}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/20" aria-hidden />
      <motion.span style={{ opacity: dim }} className="absolute inset-0 bg-royal" aria-hidden />
      <motion.span
        style={{ opacity: glow }}
        className="absolute inset-0 shadow-[inset_0_0_0_2px_hsl(var(--gold)),inset_0_0_60px_hsl(var(--gold)/0.25)]"
        aria-hidden
      />
      <span className="absolute left-4 top-4 text-[10px] font-semibold tracking-[0.28em] text-gold-light">
        {String(i + 1).padStart(2, "0")}
      </span>
      <span className="absolute inset-x-4 bottom-4 font-display text-lg font-semibold leading-tight text-ivory">{item.title}</span>
    </Link>
  );
}

function Header() {
  return (
    <Reveal className="mx-auto max-w-3xl sm:text-center">
      <p className="label-accent on-dark sm:justify-center">Discover Ijebu-Igbo</p>
      <h2 id="discover-title" className="heading-section text-ivory">
        Every side of the story, <span className="italic text-gold-light">all around you</span>
      </h2>
    </Reveal>
  );
}

function Strip() {
  return (
    <section aria-labelledby="discover-title" className="grain relative bg-royal py-11 text-ivory sm:py-24">
      <div className="container-main relative z-10">
        <Header />
      </div>
      <ul className="scrollbar-hide relative z-10 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 sm:mt-10 sm:gap-4 sm:scroll-px-8 sm:px-8 sm:pb-4">
        {DISCOVER.map((d, i) => (
          <li key={d.title} className="w-[56%] shrink-0 snap-start sm:w-[42%] md:w-[30%]">
            <Link to={d.href} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden bg-black">
                <img
                  src={d.image}
                  alt=""
                  loading="lazy"
                  style={{ objectPosition: d.imagePosition ?? "50% 50%" }}
                  className="h-full w-full object-cover"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" aria-hidden />
                <span className="absolute left-4 top-4 text-[10px] font-semibold tracking-[0.28em] text-gold-light">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="absolute inset-x-4 bottom-4 font-display text-xl font-semibold leading-tight text-ivory">{d.title}</span>
              </div>
              <p className="mt-3 text-sm leading-snug text-white/60">{d.line}</p>
              {d.documenting && (
                <div className="mt-3">
                  <Badge />
                </div>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function DiscoverRing() {
  const reduce = useReducedMotion() ?? false;
  const wide = useWide();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.5 });
  // Turn the cylinder so panel 0 starts in front and the last ends there.
  const turn = useTransform(p, [0.04, 0.96], [0, -(N - 1) * STEP]);
  const tilt = useTransform(p, [0, 0.5, 1], [10, 4, 10]);
  const [active, setActive] = useState(0);
  useMotionValueEvent(turn, "change", (t) => {
    const i = Math.max(0, Math.min(N - 1, Math.round(-t / STEP)));
    setActive((a) => (a === i ? a : i));
  });

  if (!wide || reduce) return <Strip />;

  const item = DISCOVER[active];
  return (
    <section ref={ref} aria-labelledby="discover-title" className="grain relative h-[420vh] bg-royal text-ivory">
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden pt-24">
        <div className="container-main relative z-10">
          <Header />
        </div>

        {/* The ring */}
        <div className="relative z-0 mt-10 flex-1" style={{ perspective: 1500, perspectiveOrigin: "50% 35%" }}>
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-[6%] mx-auto h-24 w-[60%] rounded-[50%] bg-[radial-gradient(ellipse,hsl(var(--gold)/0.22),transparent_70%)] blur-2xl"
          />
          <motion.div
            className="absolute left-1/2 top-1/2 h-0 w-0 [transform-style:preserve-3d]"
            style={{ rotateX: tilt, z: -RADIUS }}
          >
            <motion.div className="absolute left-0 top-0 h-0 w-0 [transform-style:preserve-3d]" style={{ rotateY: turn }}>
              {DISCOVER.map((d, i) => (
                <Panel key={d.title} item={d} i={i} turn={turn} />
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* What is in front */}
        <div className="container-main relative z-10 pb-10">
          <div className="mx-auto flex max-w-3xl items-end justify-between gap-8 border-t border-white/10 pt-6">
            <div className="min-h-[96px] flex-1" style={{ perspective: 800 }}>
                <motion.div
                  key={active}
                  initial={{ opacity: 0, rotateX: -60, y: 10 }}
                  animate={{ opacity: 1, rotateX: 0, y: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  style={{ transformOrigin: "50% 100%" }}
                  aria-live="polite"
                >
                  <Link to={item.href} className="group inline-flex items-start gap-3">
                    <span className="font-display text-2xl font-semibold leading-tight text-ivory group-hover:text-gold-light sm:text-[1.9rem]">
                      {item.title}
                    </span>
                    <ArrowUpRight size={20} className="mt-1 shrink-0 text-gold" aria-hidden />
                  </Link>
                  <p className="mt-1.5 text-sm text-white/60">{item.line}</p>
                  {item.documenting && (
                    <div className="mt-3">
                      <Badge />
                    </div>
                  )}
                </motion.div>
            </div>
            <div className="shrink-0 text-right">
              <p className="font-num text-4xl tabular-nums text-gold-light">
                {String(active + 1).padStart(2, "0")}
                <span className="text-lg text-white/35"> / {N}</span>
              </p>
              <div className="mt-3 flex gap-1" aria-hidden>
                {DISCOVER.map((d, i) => (
                  <span
                    key={d.title}
                    className={cn(
                      "h-1 w-3 transition-colors duration-300",
                      i === active ? "bg-gold" : i < active ? "bg-gold/40" : "bg-white/15",
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
