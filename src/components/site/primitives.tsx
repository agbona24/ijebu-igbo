import { motion, useInView, useReducedMotion, useScroll, useTransform, type HTMLMotionProps } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { keepNames } from "@/lib/keepNames";

export const EASE = [0.16, 1, 0.3, 1] as const;

/** Fade-and-rise on first view. Respects prefers-reduced-motion. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  as = "div",
  ...rest
}: { as?: "div" | "li"; children: ReactNode; delay?: number; y?: number; className?: string } & Omit<HTMLMotionProps<"div">, "children">) {
  const reduce = useReducedMotion();
  // "li" keeps lists valid: a list may only contain list items.
  const Tag = as === "li" ? (motion.li as unknown as typeof motion.div) : motion.div;
  return (
    <Tag
      initial={reduce ? false : { opacity: 0, y, rotateX: 10, transformPerspective: 1000 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, transformPerspective: 1000 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Editorial section heading: eyebrow label, serif title, optional intro and action. */
export function SectionHeader({
  eyebrow,
  title,
  intro,
  action,
  align = "split",
  dark = false,
  as: Tag = "h2",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: { to: string; label: string };
  align?: "split" | "center" | "left";
  dark?: boolean;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "mb-7 sm:mb-10",
        align === "split" && "grid gap-3 sm:gap-6 lg:grid-cols-12 lg:items-end",
        align === "center" && "text-center max-w-3xl mx-auto",
        dark && "on-dark",
        className,
      )}
    >
      <div className={cn(align === "split" && "lg:col-span-7")}>
        <p className={cn("label-accent", align === "center" && "justify-center")}>{eyebrow}</p>
        <Tag className={cn("heading-section", dark && "text-[hsl(var(--ivory))]")}>{keepNames(title)}</Tag>
      </div>
      {(intro || action) && (
        <div className={cn(align === "split" && "lg:col-span-5 lg:pb-2", align === "center" && "mt-5")}>
          {intro && (
            <p className={cn("text-body max-w-xl", dark && "text-white/65", align === "center" && "mx-auto")}>{intro}</p>
          )}
          {action && (
            <Link
              to={action.to}
              className={cn("link-gold mt-4 sm:mt-5", dark ? "text-[hsl(var(--gold-light))]" : "text-foreground")}
            >
              {action.label} <ArrowRight size={14} aria-hidden />
            </Link>
          )}
        </div>
      )}
    </Reveal>
  );
}

/** Thin gold ornament used between editorial elements. */
export function Ornament({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-gold", className)} aria-hidden>
      <span className="h-px w-8 bg-current opacity-60" />
      <svg width="8" height="8" viewBox="0 0 8 8"><path d="M4 0 8 4 4 8 0 4Z" fill="currentColor" /></svg>
      <span className="h-px w-8 bg-current opacity-60" />
    </span>
  );
}

/** Responsive <img> with lazy loading and decoding defaults. */
export function Img({
  src,
  alt,
  className,
  position,
  eager = false,
  sizes,
  srcSet,
  width,
  height,
  crop,
}: {
  src: string;
  alt: string;
  className?: string;
  position?: string;
  eager?: boolean;
  sizes?: string;
  srcSet?: string;
  width?: number;
  height?: number;
  /** Zoom-crop (scale from an origin), e.g. to trim printed captions off poster portraits */
  crop?: { scale: number; origin: string };
}) {
  const img = (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      decoding={eager ? "sync" : "async"}
      // @ts-expect-error fetchpriority is valid HTML but not yet in React 18 types
      fetchpriority={eager ? "high" : undefined}
      style={position ? { objectPosition: position } : undefined}
      className={cn("h-full w-full object-cover", className)}
    />
  );
  if (!crop) return img;
  return (
    <span className="block h-full w-full" style={{ transform: `scale(${crop.scale})`, transformOrigin: crop.origin }}>
      {img}
    </span>
  );
}

/**
 * Image that is unveiled by a clip-path wipe on first view, with a slow settle
 * from a slight zoom. Only clip-path/transform animate. Static with reduced motion.
 */
export function ImageReveal({
  children,
  className,
  delay = 0,
  from = "bottom",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: "bottom" | "left";
}) {
  const reduce = useReducedMotion();
  const hidden = from === "left" ? "inset(0 100% 0 0)" : "inset(100% 0 0 0)";
  // Observe an unclipped wrapper: a fully clipped element can fail to report
  // as in view, which left the image hidden for good.
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <div ref={ref} className={className}>
    <motion.div
      className="h-full w-full overflow-hidden"
      initial={reduce ? false : { clipPath: hidden }}
      animate={inView ? { clipPath: "inset(0 0% 0% 0)" } : undefined}
      transition={{ duration: 1.3, delay, ease: EASE }}
    >
      <motion.div
        className="h-full w-full"
        initial={reduce ? false : { scale: 1.18 }}
        animate={inView ? { scale: 1 } : undefined}
        transition={{ duration: 1.8, delay, ease: EASE }}
      >
        {children}
      </motion.div>
    </motion.div>
    </div>
  );
}

/**
 * Subtle parallax: the image is taller than its frame and drifts against the
 * scroll by `range` percent. Falls back to a static fill with reduced motion.
 */
export function ParallaxFrame({
  children,
  className,
  range = 8,
}: {
  children: ReactNode;
  className?: string;
  range?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${range}%`, `${range}%`]);
  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div
        style={reduce ? undefined : { y, scale: 1 + (range * 2.4) / 100 }}
        className="absolute inset-0 will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Headline whose words rise out of a mask one after another. The full text is
 * kept in one aria-label so screen readers read a single heading.
 */
export function SplitHeading({
  text,
  className,
  delay = 0,
  as: Tag = "h2",
  id,
}: {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3";
  id?: string;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <Tag id={id} aria-label={text} className={className}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            initial={reduce ? false : { y: "110%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, delay: delay + i * 0.07, ease: EASE }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
