import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/site/primitives";
import { CountUp } from "@/components/site/cinema";
import { TOTAL_BAALES, TOWNS } from "@/data/towns";
import { BLOG_POSTS } from "@/data/blogPosts";

const FIGURES = [
  { value: "1", label: "Paramount Orimolusi", note: "His Royal Majesty" },
  { value: String(TOWNS.length), label: "Town Obas", note: "His Royal Highness" },
  { value: String(TOTAL_BAALES), label: "Baales recorded", note: "across the five founding towns" },
  { value: `${BLOG_POSTS.length}`, label: "Library articles", note: "and growing" },
];

/**
 * The kingdom as an orrery: the seven towns circle the Orimolusi's crown on a
 * tilted 3D ring. Decorative (the towns are listed in full elsewhere).
 */
function KingdomOrbit() {
  const reduce = useReducedMotion();
  const step = 360 / TOWNS.length;
  return (
    <div
      aria-hidden
      className="relative mx-auto aspect-square w-full max-w-[420px] [--r:140px] sm:[--r:178px]"
      style={{ perspective: 900 }}
    >
      <div className="absolute inset-[14%] rounded-full bg-[radial-gradient(circle,hsl(var(--gold)/0.28)_0%,transparent_68%)] blur-2xl" />
      {/* Gilded rings */}
      <div className="absolute inset-0 [transform-style:preserve-3d]" style={{ transform: "rotateX(74deg)" }}>
        <motion.div
          className="absolute inset-[4%] rounded-full border border-[hsl(var(--gold)/0.45)]"
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[hsl(var(--gold))] shadow-[0_0_12px_hsl(var(--gold))]" />
        </motion.div>
        <div className="absolute inset-[22%] rounded-full border border-dashed border-[hsl(var(--gold)/0.3)]" />
      </div>
      {/* The crown */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-royal shadow-[0_25px_50px_-18px_rgba(0,0,0,0.6),inset_0_0_0_1px_hsl(var(--gold)/0.5)] sm:h-28 sm:w-28">
          <svg viewBox="0 0 24 24" className="h-11 w-11 text-[hsl(var(--gold))] drop-shadow-[0_0_10px_hsl(var(--gold)/0.6)] sm:h-12 sm:w-12" fill="currentColor">
            <path d="M3 18.5h18l-1.6-9.2-4.4 3.6L12 5.5 9 12.9 4.6 9.3 3 18.5Z" />
            <circle cx="12" cy="4.2" r="1.3" /><circle cx="3.6" cy="8" r="1.1" /><circle cx="20.4" cy="8" r="1.1" />
            <rect x="3" y="19.5" width="18" height="1.6" rx=".5" />
          </svg>
        </div>
      </motion.div>
      {/* The seven towns, orbiting */}
      <div className="absolute left-1/2 top-1/2 h-0 w-0 [transform-style:preserve-3d]" style={{ transform: "rotateX(-14deg)" }}>
        <motion.div
          className="absolute left-0 top-0 h-0 w-0 [transform-style:preserve-3d]"
          animate={reduce ? undefined : { rotateY: 360 }}
          transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
        >
          {TOWNS.map((t, i) => (
            <span
              key={t.key}
              className="absolute left-0 top-0 flex origin-top-left items-center gap-2 whitespace-nowrap border border-[hsl(var(--gold)/0.45)] bg-royal/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory shadow-lg [backface-visibility:hidden] sm:text-[11px]"
              style={{ transform: `rotateY(${i * step}deg) translateZ(var(--r)) translate(-50%, -50%)` }}
            >
              <span className="text-gold-light">{t.numeral}</span> {t.name}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

/** Opening statement after the hero: what Ijebu-Igbo is, in one breath. */
export default function KingdomIntro() {
  return (
    <section aria-labelledby="intro-title" className="section-padding overflow-x-clip bg-background">
      <div className="container-main">
        <div className="grid gap-5 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <p className="label-accent">The Kingdom</p>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              A Yoruba kingdom in Ijebu-North Local Government Area of Ogun State, South-West Nigeria.
            </p>
            <div className="-mb-14 -mt-12 sm:mb-0 sm:mt-10 lg:mt-14">
              <KingdomOrbit />
            </div>
          </Reveal>

          <div className="lg:col-span-8">
            <Reveal>
              <h2
                id="intro-title"
                className="font-display text-[clamp(1.65rem,1.05rem+2.6vw,3.25rem)] font-medium leading-[1.12] text-foreground"
              >
                Ijebu-Igbo is not a single town but a kingdom of seven towns, each governed by its own Oba —
                <span className="italic text-gold-ink"> all owing allegiance to the paramount Orimolusi.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-5 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-10">
              <p className="text-body">
                The “Igbo” in its name is a Yoruba word for forest — the wooded land its hunter-founders settled.
                Five hunting camps, “Ugbo Marun-un”, grew into Oke-Sopen, Ojowo, Atikori, Oke-Agbo and Japara.
              </p>
              <p className="text-body">
                Imope-Ijebu and Aparaki, long led by Olori-Ilu, have since been elevated to full Obaship, bringing
                the Town Obas under the Orimolusi to seven.{" "}
                <Link to="/library/seven-town-obas-of-ijebu-igbo" className="font-medium text-foreground underline decoration-[hsl(var(--gold))] underline-offset-4 hover:text-gold-ink">
                  Read the full account
                </Link>
                .
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.15}>
          <dl className="mt-8 grid grid-cols-2 sm:mt-10 border-t border-foreground/15 lg:grid-cols-4">
            {FIGURES.map((f, i) => (
              <div
                key={f.label}
                className={`py-4 pr-3 sm:py-6 sm:pr-4 ${i % 2 === 1 ? "pl-6 border-l border-foreground/15" : ""} ${i >= 2 ? "border-t border-foreground/15 lg:border-t-0" : ""} lg:pl-8 lg:first:pl-0 ${i > 0 ? "lg:border-l lg:border-foreground/15" : ""}`}
              >
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="block font-num text-[clamp(2.25rem,1.6rem+2.5vw,4.25rem)] font-medium leading-none text-foreground tabular-nums">
                    <CountUp value={Number(f.value)} />
                  </span>
                  <span className="mt-2 block text-[11px] sm:mt-3 font-semibold uppercase tracking-[0.22em] text-foreground">{f.label}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{f.note}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="mt-4 flex sm:justify-end">
          <Link to="/royal/institutions" className="link-gold text-foreground">
            The ruling hierarchy <ArrowRight size={14} aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
