import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Quote } from "lucide-react";
import { Img, ParallaxFrame, Reveal } from "@/components/site/primitives";
import { keepNames } from "@/lib/keepNames";
import { useSanityKings } from "@/hooks/useSanityKings";
import { Tilt3D, lift } from "@/components/site/cinema";

/**
 * The Orimolusi institution — an editorial feature in royal black.
 * Lineage entries come from the kings collection (Sanity, with a local fallback).
 */
export default function OrimolusiFeature() {
  const { data: kings = [] } = useSanityKings();
  const reigning = kings.find((k) => k.status === "Present") ?? kings[0];
  const lineage = [...kings].sort((a, b) => (a.status === "Present" ? 1 : 0) - (b.status === "Present" ? 1 : 0));

  return (
    <section aria-labelledby="orimolusi-title" className="grain relative overflow-hidden bg-royal text-ivory">
      <div className="container-main relative z-10 section-padding">
        <div className="grid items-start gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Visual: the palace, with the reigning Orimolusi */}
          <Reveal className="relative pb-10 lg:sticky lg:top-28 lg:col-span-5">
            <Tilt3D max={8}>
            <div className="aspect-[4/3] overflow-hidden lg:aspect-[4/5]">
            <figure className="relative h-full overflow-hidden">
              <ParallaxFrame className="h-full" range={6}>
              <Img
                src="/images/hero/aafin-orimolusi-palace-1448.webp"
                srcSet="/images/hero/aafin-orimolusi-palace-960.webp 960w, /images/hero/aafin-orimolusi-palace-1448.webp 1448w"
                sizes="(min-width: 1024px) 45vw, 100vw"
                alt="The gate of Aafin Orimolusi, the palace of the Orimolusi of Ijebu-Igbo, crowned with the royal emblem"
                position="55% 50%"
              />
              </ParallaxFrame>
              <div className="absolute inset-0 bg-gradient-to-t from-royal/80 via-transparent to-transparent" aria-hidden />
              <figcaption className="absolute bottom-4 left-4 right-[52%] sm:bottom-5 sm:left-5 sm:right-5 text-[11px] uppercase tracking-[0.24em] text-white/70 lg:right-[45%]">
                Aafin Orimolusi — the palace
              </figcaption>
            </figure>
            </div>
            {reigning && (
              <Link
                to={`/royal/orimolusi/${reigning.slug}`}
                className="group absolute -bottom-10 right-4 w-[44%] max-w-[230px] border-[6px] border-ivory bg-ivory shadow-[0_30px_60px_-25px_rgba(0,0,0,0.9)] sm:right-8 lg:-right-8"
                style={lift(70)}
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <Img
                    src="/images/hero/orimolusi-portrait-480.webp"
                    alt={`${reigning.name}, the reigning Orimolusi`}
                    position="50% 15%"
                    className="transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="px-2 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-royal">Reigning Orimolusi</p>
              </Link>
            )}
            </Tilt3D>
          </Reveal>

          {/* Editorial text */}
          <div className="on-dark lg:col-span-7 lg:pl-4">
            <Reveal>
              <p className="label-accent">The Royal Institution</p>
              <h2 id="orimolusi-title" className="heading-section text-ivory">
                {keepNames("The Orimolusi of Ijebu-Igbo")}
              </h2>
              <p className="mt-3 font-display text-lg sm:mt-4 italic leading-snug text-gold-light sm:text-2xl">
                “Ori Lomo Olusi” — only God knows who will prosper.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-5 space-y-4 sm:mt-6 text-[15px] leading-relaxed text-white/70 sm:text-base">
              <p>
                The Orimolusi is the first-class, paramount ruler of Ijebu-Igbo, presiding over seven Town Obas. The
                title traces back to Onayelu, a prince of Ijebu-Ode, installed at Oke-Tako by Ogunelegi, Princess
                Sopenlukale and the Agemo priest Moki as the first Oloja Ugbo.
              </p>
              <p>
                Oke-Tako, in Oke-Sopen, remains the only seat the paramount throne has ever held. The honorific
                His Royal Majesty is reserved for the Orimolusi and the Awujale of Ijebu-Ode alone.
              </p>
            </Reveal>

            {reigning?.quote && (
              <Reveal delay={0.15}>
                <blockquote className="mt-7 border-l border-accent pl-5 sm:pl-6">
                  <Quote size={18} className="mb-3 text-gold" aria-hidden />
                  <p className="font-display text-xl leading-snug text-ivory sm:text-2xl">“{reigning.quote}”</p>
                  <footer className="mt-3 text-xs uppercase tracking-[0.2em] text-white/50">— {reigning.name}</footer>
                </blockquote>
              </Reveal>
            )}

            {/* Lineage */}
            <Reveal delay={0.2} className="mt-8">
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-white/50">The documented lineage</h3>
              <ol className="mt-3 border-t border-white/10">
                {lineage.map((k) => (
                  <li key={k.slug} className="border-b border-white/10">
                    <Link
                      to={`/royal/orimolusi/${k.slug}`}
                      className="group flex items-center justify-between gap-4 py-3"
                    >
                      <span>
                        <span className="block font-display text-lg text-ivory sm:text-xl transition-colors group-hover:text-gold-light">
                          {k.name}
                        </span>
                        <span className="text-xs text-white/50">{k.reign}</span>
                      </span>
                      <ArrowUpRight size={16} className="shrink-0 text-gold transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  </li>
                ))}
                <li className="border-b border-white/10 py-3 text-sm text-white/45">
                  1994 – 2022 · The throne stood vacant for twenty-eight years.
                </li>
              </ol>
            </Reveal>

            <Reveal delay={0.25} className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
              {reigning && (
                <Link to={`/royal/orimolusi/${reigning.slug}`} className="btn-primary">
                  The Orimolusi's profile <ArrowRight size={15} aria-hidden />
                </Link>
              )}
              <Link to="/library/how-orimolusi-got-its-name" className="link-gold self-start py-2 text-ivory hover:text-gold-light sm:self-auto">
                Two legends of the name
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
