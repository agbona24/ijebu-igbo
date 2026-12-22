import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Cinematic 3D toolkit for the homepage. Pure CSS 3D (perspective,
 * preserve-3d, translateZ) driven by framer-motion: no WebGL, no extra
 * libraries. Only transform and opacity animate. Every effect switches off
 * with prefers-reduced-motion, and pointer tilt only runs on a mouse.
 */

export function useFinePointer() {
  const query = "(hover: hover) and (pointer: fine)";
  const [match, setMatch] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return match;
}

/**
 * A surface that tilts toward the pointer in 3D, with a soft moving glare.
 * Children can lift off the surface with `style={{ transform: "translateZ(60px)" }}`
 * (keep overflow-hidden off the path between them and this component).
 */
export function Tilt3D({
  children,
  className,
  innerClassName,
  max = 7,
  lift = 1.015,
  glare = true,
  perspective = 1100,
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  max?: number;
  lift?: number;
  glare?: boolean;
  perspective?: number;
}) {
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const hover = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 160, damping: 20, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 160, damping: 20, mass: 0.6 });
  const sh = useSpring(hover, { stiffness: 200, damping: 26 });
  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const scale = useTransform(sh, [0, 1], [1, lift]);
  const gx = useTransform(sx, [0, 1], [0, 100]);
  const gy = useTransform(sy, [0, 1], [0, 100]);
  const glareBg = useMotionTemplate`radial-gradient(480px circle at ${gx}% ${gy}%, rgba(255,236,200,0.28), rgba(255,236,200,0) 45%)`;

  const active = fine && !reduce;
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!active || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
    hover.set(1);
  };
  const leave = () => {
    px.set(0.5);
    py.set(0.5);
    hover.set(0);
  };

  if (!active) return <div className={cn("relative", className, innerClassName)}>{children}</div>;

  return (
    <div className={cn("relative", className)} style={{ perspective }} onPointerMove={move} onPointerLeave={leave}>
      <motion.div
        style={{ rotateX, rotateY, scale }}
        className={cn("relative h-full [transform-style:preserve-3d] will-change-transform", innerClassName)}
      >
        {children}
        {glare && (
          <motion.span
            aria-hidden
            style={{ background: glareBg, opacity: sh, transform: "translateZ(1px)" }}
            className="pointer-events-none absolute inset-0 z-30 mix-blend-screen"
          />
        )}
      </motion.div>
    </div>
  );
}

/**
 * Content that swings up from a tilted-back plane as it scrolls into view,
 * like a table top or a film screen settling into place.
 */
export function ScrollTilt({
  children,
  className,
  from = 22,
  origin = "50% 0%",
}: {
  children: ReactNode;
  className?: string;
  from?: number;
  origin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 30%"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });
  const rotateX = useTransform(p, [0, 1], [from, 0]);
  const scale = useTransform(p, [0, 1], [0.9, 1]);
  const opacity = useTransform(p, [0, 0.45], [0.25, 1]);
  return (
    <div ref={ref} className={className} style={{ perspective: 1500 }}>
      <motion.div style={reduce ? undefined : { rotateX, scale, opacity, transformOrigin: origin }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/** A number that counts up once it is on screen, flipping in on a 3D hinge. */
export function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, value, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, reduce, value]);
  return (
    <motion.span
      ref={ref}
      className={cn("inline-block tabular-nums", className)}
      initial={reduce ? false : { rotateX: -85, opacity: 0, transformPerspective: 600 }}
      animate={inView ? { rotateX: 0, opacity: 1, transformPerspective: 600 } : undefined}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: "50% 100%" }}
    >
      {n}
    </motion.span>
  );
}

/** Lift a child off a Tilt3D surface. */
export const lift = (z: number, extra = ""): CSSProperties => ({ transform: `translateZ(${z}px) ${extra}`.trim() });
