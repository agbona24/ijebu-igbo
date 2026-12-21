import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { EASE, Img } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

export interface Crumb {
  label: string;
  to?: string;
}

interface Props {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  crumbs?: Crumb[];
  image?: { src: string; alt: string; position?: string; crop?: { scale: number; origin: string }; caption?: string };
  /** Background photograph laid under a deep overlay */
  backdrop?: string;
  children?: ReactNode;
  className?: string;
}

/**
 * Interior page header — dark, editorial, with optional framed portrait.
 * Pair with <Navbar overlay />.
 */
export default function PageHero({ eyebrow, title, intro, crumbs, image, backdrop, children, className }: Props) {
  const reduce = useReducedMotion();
  const anim = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease: EASE } };

  return (
    <section className={cn("grain relative isolate overflow-hidden bg-royal text-ivory", className)}>
      {backdrop && (
        <div className="absolute inset-0 -z-10" aria-hidden>
          <img src={backdrop} alt="" className="h-full w-full object-cover opacity-30 grayscale-[40%]" />
          <div className="absolute inset-0 bg-gradient-to-r from-royal via-royal/90 to-royal/70" />
        </div>
      )}

      <div className="container-main relative z-10 pt-28 pb-12 sm:pt-32 md:pt-32 lg:pb-16">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex flex-wrap items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-white/45">
              <li>
                <Link to="/" className="hover:text-gold-light">Home</Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  <ChevronRight size={11} aria-hidden className="opacity-60" />
                  {c.to ? (
                    <Link to={c.to} className="hover:text-gold-light">{c.label}</Link>
                  ) : (
                    <span aria-current="page" className="text-white/70">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className={cn("grid gap-12", image && "lg:grid-cols-12 lg:items-end lg:gap-10")}>
          <div className={cn(image ? "lg:col-span-7" : "max-w-4xl")}>
            <motion.p {...anim(0.05)} className="mb-6 flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.32em] text-gold-light sm:text-xs">
              <span className="h-px w-10 bg-accent" aria-hidden />
              {eyebrow}
            </motion.p>
            <motion.h1 {...anim(0.12)} className="heading-display text-[clamp(2.8rem,1.6rem+5vw,6rem)] text-ivory">
              {title}
            </motion.h1>
            {intro && (
              <motion.div {...anim(0.22)} className="mt-7 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
                {intro}
              </motion.div>
            )}
            {children && <motion.div {...anim(0.3)} className="mt-9">{children}</motion.div>}
          </div>

          {image && (
            <motion.figure
              className="relative lg:col-span-5"
              initial={reduce ? false : { opacity: 0, clipPath: "inset(100% 0 0 0)" }}
              animate={{ opacity: 1, clipPath: "inset(0% 0 0 0)" }}
              transition={{ duration: 1.3, delay: 0.15, ease: EASE }}
            >
              <span aria-hidden className="absolute -right-3 -top-3 bottom-3 left-3 border border-[hsl(var(--gold)/0.5)] sm:-right-4 sm:-top-4" />
              <div className="relative aspect-[16/11] overflow-hidden bg-white/5 sm:aspect-[4/3] lg:aspect-[4/5]">
                <Img src={image.src} alt={image.alt} position={image.position} crop={image.crop} eager />
              </div>
              {image.caption && (
                <figcaption className="mt-3 text-[11px] uppercase tracking-[0.2em] text-white/50">{image.caption}</figcaption>
              )}
            </motion.figure>
          )}
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[hsl(var(--gold)/0.5)] to-transparent" aria-hidden />
    </section>
  );
}
