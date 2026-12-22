import { Link } from "react-router-dom";
import { ArrowRight, BookOpenCheck, Camera, FileText, HandHeart, Mic } from "lucide-react";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { Reveal } from "@/components/site/primitives";
import { keepNames } from "@/lib/keepNames";
import { cn } from "@/lib/utils";

export const CONTRIBUTION_WAYS = [
  {
    key: "photographs",
    icon: Camera,
    title: "Submit historical photographs",
    text: "Old family pictures, coronations, festivals, buildings that have changed or vanished — with whatever you know of who, where and when.",
  },
  {
    key: "oral-history",
    icon: Mic,
    title: "Share oral histories",
    text: "Oriki, family accounts and the stories elders tell. Recordings or written transcripts are both welcome.",
  },
  {
    key: "documents",
    icon: FileText,
    title: "Contribute historical documents",
    text: "Letters, gazettes, chieftaincy records, programmes and newspaper cuttings that document Ijebu-Igbo's past.",
  },
  {
    key: "corrections",
    icon: BookOpenCheck,
    title: "Correct or supplement a record",
    text: "Spotted an error, a missing name or a date that needs a source? Tell us which page, and what you know.",
  },
  {
    key: "support",
    icon: HandHeart,
    title: "Support preservation",
    text: "Help digitise, translate and catalogue — or connect us with families, palaces and institutions holding records.",
  },
] as const;

/** Archival prints that fan out in 3D as the section scrolls into view. */
const PRINTS = [
  { src: "/images/oba-adeboye-2.webp", caption: "Royal portrait", pos: "50% 20%", r: -14, x: -150, z: -40, gray: true },
  { src: "/images/atikori/oke-oyinbo-colonial-office.webp", caption: "Oke-Oyinbo", pos: "50% 50%", r: 10, x: 150, z: -20, gray: true },
  { src: "/images/oke-sopen/iledi-osugbo-ibile.webp", caption: "Iledi Osugbo", pos: "50% 50%", r: -3, x: 0, z: 40, gray: false },
] as const;

function Print({ print, p }: { print: (typeof PRINTS)[number]; p: MotionValue<number> }) {
  const x = useTransform(p, [0, 1], [0, print.x * 0.75]);
  const rotateZ = useTransform(p, [0, 1], [0, print.r]);
  const rotateY = useTransform(p, [0, 1], [0, print.x > 0 ? -18 : print.x < 0 ? 18 : 0]);
  return (
    <motion.figure
      style={{ x, rotateZ, rotateY, z: print.z }}
      className="absolute left-1/2 top-1/2 -ml-[105px] -mt-[150px] w-[210px] bg-ivory p-2.5 pb-8 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]"
    >
      <img
        src={print.src}
        alt=""
        loading="lazy"
        style={{ objectPosition: print.pos }}
        className={`aspect-[4/5] w-full object-cover ${print.gray ? "grayscale sepia-[.35]" : ""}`}
      />
      <figcaption className="absolute inset-x-0 bottom-2 text-center font-display text-sm italic text-royal/80">{print.caption}</figcaption>
    </motion.figure>
  );
}

function PrintStack() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 45%"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  const fanned = useTransform(p, (v) => (reduce ? 1 : v));
  return (
    <div ref={ref} aria-hidden className="relative mx-auto mt-14 hidden h-[340px] max-w-[520px] lg:block" style={{ perspective: 1200 }}>
      <div className="absolute inset-0 [transform-style:preserve-3d]" style={{ transform: "rotateX(14deg)" }}>
        {PRINTS.map((pr) => (
          <Print key={pr.src} print={pr} p={fanned} />
        ))}
      </div>
    </div>
  );
}

/**
 * Community heritage contribution.
 *
 * - `band` (default): one slim strip that closes a page. Every page ends with
 *   it, so it stays short; the full list of ways to help lives on /contribute.
 * - `list`: the five ways to contribute, each with its own link (the
 *   Contribute page only).
 * - `feature`: the homepage version, with the fanned archive prints. Phones
 *   show just the message and buttons.
 */
export default function ContributeSection({ variant = "band" }: { variant?: "band" | "list" | "feature" }) {
  if (variant === "band") {
    return (
      <section aria-labelledby="contribute-title" className="grain relative bg-brown text-ivory">
        <div className="container-main relative z-10 flex flex-col gap-5 py-9 sm:gap-6 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <h2 id="contribute-title" className="font-display text-[clamp(1.5rem,1.2rem+1.2vw,2.1rem)] font-semibold leading-tight text-ivory">
              {keepNames("Help write the history of Ijebu-Igbo")}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/70 sm:text-[15px]">
              Photographs, oral histories, documents and corrections from the community. Every submission is reviewed
              before it joins the archive.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-x-8 gap-y-3">
            <Link to="/contribute" className="btn-primary">
              How to contribute <ArrowRight size={15} aria-hidden />
            </Link>
            <Link to="/contact?topic=contribution" className="link-gold py-2 text-ivory hover:text-gold-light">
              Send a record
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const feature = variant === "feature";
  return (
    <section aria-labelledby="contribute-title" className="grain relative bg-brown text-ivory">
      <div className="container-main relative z-10 section-padding">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="on-dark lg:col-span-5">
            <p className="label-accent">Preserve the Record</p>
            <h2 id="contribute-title" className="heading-section text-ivory">
              {feature ? keepNames("Help write the history of Ijebu-Igbo") : "Five ways to help"}
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/70">
              {feature
                ? "Photographs, oral histories, documents and corrections from the community. Every submission is reviewed before it joins the archive."
                : "Choose what you hold. Each link opens the contact form with the right topic already set."}
            </p>
            {feature && (
              <div className="mt-6 flex flex-col gap-4 sm:mt-10 sm:flex-row sm:items-center sm:gap-8">
                <Link to="/contribute" className="btn-primary">
                  How to contribute <ArrowRight size={15} aria-hidden />
                </Link>
                <Link to="/contact?topic=contribution" className="link-gold self-start py-2 text-ivory hover:text-gold-light sm:self-auto">
                  Send a record
                </Link>
              </div>
            )}
            {feature && <PrintStack />}
          </Reveal>

          <ol className={cn("border-t border-white/15 lg:col-span-7", feature && "hidden sm:block")}>
            {CONTRIBUTION_WAYS.map((w, i) => (
              <Reveal key={w.key} delay={i * 0.06}>
                <li className="grid grid-cols-[2.75rem_1fr] gap-4 border-b border-white/15 py-5 sm:grid-cols-[3.5rem_1fr]">
                  <span className="flex h-11 w-11 items-center justify-center border border-[hsl(var(--gold)/0.5)] text-gold-light">
                    <w.icon size={18} strokeWidth={1.5} aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-[1.35rem] font-semibold leading-tight text-ivory">{w.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/65">{w.text}</p>
                    <Link
                      to={`/contact?topic=contribution&type=${w.key}`}
                      className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light hover:text-ivory"
                    >
                      Start this contribution <ArrowRight size={12} aria-hidden />
                    </Link>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
