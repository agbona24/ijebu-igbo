import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const EASE = [0.16, 1, 0.3, 1] as const;

/** Fade-and-rise on first view. Respects prefers-reduced-motion. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  ...rest
}: { children: ReactNode; delay?: number; y?: number; className?: string } & Omit<HTMLMotionProps<"div">, "children">) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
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
        "mb-10 sm:mb-14",
        align === "split" && "grid gap-6 lg:grid-cols-12 lg:items-end",
        align === "center" && "text-center max-w-3xl mx-auto",
        dark && "on-dark",
        className,
      )}
    >
      <div className={cn(align === "split" && "lg:col-span-7")}>
        <p className={cn("label-accent", align === "center" && "justify-center")}>{eyebrow}</p>
        <Tag className={cn("heading-section", dark && "text-[hsl(var(--ivory))]")}>{title}</Tag>
      </div>
      {(intro || action) && (
        <div className={cn(align === "split" && "lg:col-span-5 lg:pb-2", align === "center" && "mt-5")}>
          {intro && (
            <p className={cn("text-body max-w-xl", dark && "text-white/65", align === "center" && "mx-auto")}>{intro}</p>
          )}
          {action && (
            <Link
              to={action.to}
              className={cn("link-gold mt-5", dark ? "text-[hsl(var(--gold-light))]" : "text-foreground")}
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
