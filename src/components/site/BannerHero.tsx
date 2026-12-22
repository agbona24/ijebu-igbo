import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { EASE } from "@/components/site/primitives";

/** The Ijebu-Igbo arch at sunset, supplied for the interior banners. */
export const ARCH_BANNER = {
  wide: "/images/places/ijebu-igbo-arch-sunset-1200.webp",
  srcSet:
    "/images/places/ijebu-igbo-arch-sunset-800.webp 800w, /images/places/ijebu-igbo-arch-sunset-1200.webp 1200w, /images/places/ijebu-igbo-arch-sunset-1774.webp 1774w",
  portrait: "/images/places/ijebu-igbo-arch-sunset-portrait.webp",
  alt: "The Ijebu-Igbo arch at sunset, with the town and hills beyond",
};

/**
 * Full-bleed photographic banner for interior pages (Places, Gallery):
 * eyebrow with gold rules, a large serif title, and a short intro.
 */
export default function BannerHero({
  eyebrow,
  title,
  intro,
  crumb,
  size = "lg",
  image = ARCH_BANNER,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  crumb: string;
  size?: "md" | "lg";
  image?: typeof ARCH_BANNER;
}) {
  const reduce = useReducedMotion();
  const anim = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease: EASE } };

  return (
    <section
      className={
        size === "lg"
          ? "relative isolate flex min-h-[430px] items-end overflow-hidden bg-royal text-ivory sm:min-h-[620px] lg:h-[78vh] lg:items-center"
          : "relative isolate flex min-h-[380px] items-end overflow-hidden bg-royal text-ivory sm:min-h-[480px] lg:h-[58vh] lg:items-center"
      }
    >
      <picture className="absolute inset-0 -z-20">
        <source media="(max-width: 639px)" srcSet={image.portrait} />
        <img
          src={image.wide}
          srcSet={image.srcSet}
          sizes="100vw"
          width={1774}
          height={887}
          alt={image.alt}
          className="h-full w-full object-cover object-[50%_100%] sm:object-[70%_50%]"
          // @ts-expect-error fetchpriority is valid HTML but not yet in React 18 types
          fetchpriority="high"
        />
      </picture>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(23,21,19,0.45)_0%,rgba(23,21,19,0.15)_25%,rgba(23,21,19,0.88)_62%,rgba(23,21,19,0.97)_100%)] sm:bg-[linear-gradient(90deg,rgba(23,21,19,0.88)_0%,rgba(23,21,19,0.6)_38%,rgba(23,21,19,0)_70%)]"
      />
      <div className="container-main w-full pb-9 pt-40 sm:pb-12 sm:pt-32 lg:pb-0 lg:pt-20">
        <motion.nav {...anim(0)} aria-label="Breadcrumb" className="mb-4 sm:mb-7">
          <ol className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-white/55">
            <li><Link to="/" className="hover:text-gold-light">Home</Link></li>
            <li className="flex items-center gap-1.5">
              <ChevronRight size={11} aria-hidden />
              <span aria-current="page" className="text-white/80">{crumb}</span>
            </li>
          </ol>
        </motion.nav>
        <motion.p {...anim(0.08)} className="mb-5 hidden items-center gap-4 text-[11px] sm:flex font-semibold uppercase tracking-[0.36em] text-gold-light sm:text-xs">
          <span className="h-px w-10 bg-accent" aria-hidden /> {eyebrow} <span className="h-px w-10 bg-accent" aria-hidden />
        </motion.p>
        <motion.h1 {...anim(0.15)} className="font-display text-[clamp(2.4rem,6.4vw,5.6rem)] font-bold leading-[0.98] text-ivory">
          {title}
        </motion.h1>
        {intro && (
          <motion.p {...anim(0.3)} className="mt-3 max-w-lg sm:mt-6 text-base leading-relaxed text-white/80 sm:text-lg">
            {intro}
          </motion.p>
        )}
      </div>
    </section>
  );
}
