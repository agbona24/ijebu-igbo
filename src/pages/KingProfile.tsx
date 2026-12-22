import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Crown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import Lightbox, { useLightbox } from "@/components/Lightbox";
import { EASE, Img, Reveal } from "@/components/site/primitives";
import { useSanityKings } from "@/hooks/useSanityKings";
import { BLOG_POSTS } from "@/data/blogPosts";
import { TOWN_OBAS } from "@/data/towns";
import seo from "@/config/seo.json";

/** Plain photographs to lead with, ahead of the commemorative posters in the record. */
const LEAD_PORTRAIT: Record<string, { src: string; alt: string }> = {
  "jaiyeoba-adebajo": { src: "/images/hero/orimolusi-portrait-1200.webp", alt: "Oba Lawrence Jaiyeoba Adebajo in white agbada with coral beads" },
  adeboye: { src: "/images/oba-adeboye-2.webp", alt: "Archival photograph of Late Oba Joel Adeboye in beaded crown and robes" },
};

/**
 * Orimolusi profile — an editorial record of one reign.
 * (All hooks run before any early return: fixes the former conditional useState.)
 */
export default function KingProfile() {
  const { slug = "" } = useParams();
  const { data: kings = [] } = useSanityKings();
  const king = kings.find((k) => k.slug === slug);
  const [active, setActive] = useState(0);

  const photos = useMemo(() => {
    if (!king) return [];
    const lead = LEAD_PORTRAIT[king.slug];
    const record = (king.photos?.length ? king.photos : [king.photo]).map((src, i) => ({ src, alt: `${king.name} — photograph ${i + 1}` }));
    return lead ? [lead, ...record.filter((p) => p.src !== lead.src)] : record;
  }, [king]);

  const related = useMemo(() => {
    if (!king) return [];
    const surname = king.name.split(" ").slice(-1)[0].toLowerCase();
    return BLOG_POSTS.filter((p) => `${p.title} ${p.excerpt}`.toLowerCase().includes(surname) || p.category === "Kingship & History").slice(0, 4);
  }, [king]);

  const lightbox = useLightbox(photos);

  if (!king) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main id="main" className="container-main flex min-h-[70vh] flex-col items-center justify-center pt-24 text-center">
          <p className="label-accent justify-center">The Orimolusi</p>
          <h1 className="heading-section">Profile not found</h1>
          <Link to="/royal/obas" className="link-gold mt-8 text-foreground">Meet the Obas <ArrowRight size={14} aria-hidden /></Link>
        </main>
        <Footer />
      </div>
    );
  }

  const isPresent = king.status === "Present";
  const others = kings.filter((k) => k.slug !== king.slug);
  const url = `${seo.siteUrl}/heritage/orimolusi/${king.slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: king.name,
      alternateName: king.fullTitle,
      jobTitle: "Orimolusi of Ijebu-Igbo",
      description: king.subtitle,
      image: `${seo.siteUrl}${photos[0]?.src ?? king.photo}`,
      url,
      homeLocation: { "@type": "Place", name: king.hometown },
      ...(king.quote ? { knowsAbout: "Ijebu-Igbo" } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: seo.siteUrl },
        { "@type": "ListItem", position: 2, name: "The Obas", item: `${seo.siteUrl}/obas` },
        { "@type": "ListItem", position: 3, name: king.name, item: url },
      ],
    },
  ];

  const facts = [
    ["Reign", king.reign],
    ...(king.born ? [["Born", king.born]] : []),
    ...(king.died ? [["Died", king.died]] : []),
    ["Hometown", king.hometown],
  ];

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={`${king.name}${king.subtitle ? ` — ${king.subtitle}` : ""} | Ijebu-Igbo Heritage`}
        description={`${king.name}, ${king.subtitle ?? "an Orimolusi of Ijebu-Igbo"}. Read the history, reign and legacy of this Ijebu-Igbo king.`.slice(0, 155)}
        image={photos[0]?.src ?? king.photo}
        type="profile"
        canonicalPath={`/royal/orimolusi/${king.slug}`}
        jsonLd={jsonLd}
      />
      <Navbar overlay />

      <main id="main">
        {/* ── Masthead ─────────────────────────────────────────────── */}
        <section className="grain relative overflow-hidden bg-royal text-ivory">
          <div className="container-main relative z-10 grid gap-8 pb-10 pt-24 sm:gap-14 sm:pb-16 sm:pt-32 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-24 lg:pt-36">
            <div className="lg:col-span-7">
              <nav aria-label="Breadcrumb" className="mb-6 text-[11px] sm:mb-10 uppercase tracking-[0.2em] text-white/45">
                <Link to="/" className="hover:text-gold-light">Home</Link>
                <span className="mx-2 opacity-50">/</span>
                <Link to="/royal/obas" className="hover:text-gold-light">The Obas</Link>
                <span className="mx-2 opacity-50">/</span>
                <span className="text-white/70" aria-current="page">The Orimolusi</span>
              </nav>
              <p className="mb-3 flex items-center gap-3 sm:mb-6 sm:gap-4 text-[11px] font-semibold uppercase tracking-[0.32em] text-gold-light sm:text-xs">
                <span className="h-px w-7 bg-accent sm:w-10" aria-hidden />
                {isPresent ? "The Reigning Orimolusi" : "Orimolusi of Ijebu-Igbo"}
              </p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EASE }}
                className="heading-display text-[clamp(2.2rem,1.1rem+4.4vw,5.6rem)] text-ivory"
              >
                {king.name}
              </motion.h1>
              {king.subtitle && (
                <p className="mt-3 max-w-2xl font-display text-lg sm:mt-6 italic leading-snug text-gold-light sm:text-2xl">{king.subtitle}</p>
              )}
              <dl className="mt-6 grid max-w-2xl sm:mt-10 border-t border-white/10 sm:grid-cols-2">
                {facts.map(([k, v]) => (
                  <div key={k} className="border-b border-white/10 py-3 sm:py-4 sm:pr-6">
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/45">{k}</dt>
                    <dd className="mt-1 text-[15px] text-white/80">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Portrait */}
            <div className="lg:col-span-5">
              <figure className="relative mx-auto max-w-[420px]">
                <div className="relative">
                <span aria-hidden className="absolute -right-3 -top-3 bottom-3 left-3 hidden border sm:block border-[hsl(var(--gold)/0.5)] sm:-right-5 sm:-top-5" />
                <button
                  type="button"
                  onClick={() => lightbox.open(active)}
                  className="relative block aspect-square w-full overflow-hidden bg-white/5 sm:aspect-[4/5]"
                  aria-label="Enlarge portrait"
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={photos[active]?.src}
                      src={photos[active]?.src}
                      alt={photos[active]?.alt}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className={`h-full w-full object-cover object-top ${king.slug === "adeboye" && active === 0 ? "grayscale" : ""}`}
                    />
                  </AnimatePresence>
                </button>
                </div>
                {photos.length > 1 && (
                  <div className="mt-4 flex gap-2" role="group" aria-label="Choose portrait">
                    {photos.map((p, i) => (
                      <button
                        key={p.src}
                        type="button"
                        onClick={() => setActive(i)}
                        aria-pressed={i === active}
                        aria-label={`Show photograph ${i + 1}`}
                        className={`h-16 w-14 overflow-hidden border transition-opacity ${i === active ? "border-accent" : "border-white/15 opacity-55 hover:opacity-90"}`}
                      >
                        <img src={p.src} alt="" className="h-full w-full object-cover object-top" loading="lazy" />
                      </button>
                    ))}
                  </div>
                )}
              </figure>
            </div>
          </div>
        </section>

        {/* ── Quote ─────────────────────────────────────────────────── */}
        {king.quote && (
          <section className="border-b border-foreground/10 bg-background py-9 sm:py-24">
            <Reveal className="container-main mx-auto max-w-4xl text-center">
              <span className="font-display text-6xl leading-none text-gold" aria-hidden>“</span>
              <blockquote className="font-display text-[clamp(1.6rem,1.1rem+2vw,2.8rem)] leading-[1.25] text-foreground">
                {king.quote}
              </blockquote>
              <p className="mt-6 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">— {king.quoteAuthor ?? king.name}</p>
            </Reveal>
          </section>
        )}

        {/* ── Biography ─────────────────────────────────────────────── */}
        <section aria-labelledby="bio" className="section-padding bg-background">
          <div className="container-main grid gap-9 sm:gap-14 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="label-accent">Titles &amp; honours</p>
                <ul className="border-t border-foreground/15">
                  {king.titles.map((t) => (
                    <li key={t} className="flex items-start gap-3 border-b border-foreground/15 py-2.5 text-[15px] sm:py-3.5 text-foreground/85">
                      <Crown size={13} className="mt-1.5 shrink-0 text-gold" aria-hidden /> {t}
                    </li>
                  ))}
                </ul>
                {king.author && <p className="mt-6 text-xs italic text-muted-foreground">Biography {king.author.replace(/^By /i, "by ")}</p>}
              </div>
            </aside>
            <div className="lg:col-span-8">
              <Reveal>
                <p className="label-accent">Biography</p>
                <h2 id="bio" className="heading-section mb-5 sm:mb-10">The life and reign</h2>
              </Reveal>
              <div className="max-w-[68ch] space-y-5 text-[16px] leading-[1.7] sm:space-y-6 sm:text-[17px] sm:leading-[1.8] text-foreground/85">
                {king.biography.map((p, i) => (
                  <p key={i} className={i === 0 ? "drop-cap" : undefined}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Contributions / milestones ────────────────────────────── */}
        {king.achievements?.length > 0 && (
          <section aria-labelledby="contrib" className="grain relative bg-royal text-ivory">
            <div className="container-main relative z-10 section-padding">
              <Reveal className="on-dark mb-6 sm:mb-12">
                <p className="label-accent">Historical record</p>
                <h2 id="contrib" className="heading-section text-ivory">{isPresent ? "Milestones" : "Contributions & legacy"}</h2>
              </Reveal>
              <ol className="grid border-t border-white/10 md:grid-cols-2">
                {king.achievements.map((a, i) => (
                  <li key={i} className="grid grid-cols-[4rem_1fr] gap-3 border-b border-white/10 py-3.5 sm:grid-cols-[6.5rem_1fr] sm:gap-4 sm:py-5 md:odd:pr-8 md:even:border-l md:even:pl-8">
                    <span className="font-display text-lg italic text-gold-light sm:text-2xl tabular-nums">{a.year}</span>
                    <span className="text-[15px] leading-snug text-white/75 sm:leading-relaxed">{a.event}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* ── Photographs ───────────────────────────────────────────── */}
        <section aria-labelledby="photos" className="section-padding bg-background">
          <div className="container-main">
            <Reveal>
              <p className="label-accent">Photographs</p>
              <h2 id="photos" className="heading-section mb-10">From the archive</h2>
            </Reveal>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {photos.map((p, i) => (
                <li key={p.src}>
                  <button type="button" onClick={() => lightbox.open(i)} className="group block aspect-[4/5] w-full overflow-hidden bg-surface" aria-label={`Enlarge: ${p.alt}`}>
                    <Img src={p.src} alt={p.alt} position="50% 15%" className="transition-transform duration-700 group-hover:scale-105" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Lineage & related ─────────────────────────────────────── */}
        <section aria-labelledby="lineage" className="section-padding bg-surface">
          <div className="container-main grid gap-14 lg:grid-cols-2">
            <Reveal>
              <p className="label-accent">The lineage</p>
              <h2 id="lineage" className="heading-section mb-8">Other Orimolusi on record</h2>
              <ul className="border-t border-foreground/15">
                {others.map((k) => (
                  <li key={k.slug} className="border-b border-foreground/15">
                    <Link to={`/royal/orimolusi/${k.slug}`} className="group flex items-center justify-between gap-4 py-5">
                      <span>
                        <span className="block font-display text-2xl text-foreground group-hover:text-gold-ink">{k.name}</span>
                        <span className="text-sm text-muted-foreground">{k.reign}</span>
                      </span>
                      <ArrowUpRight size={16} className="text-gold-ink" aria-hidden />
                    </Link>
                  </li>
                ))}
                <li className="border-b border-foreground/15 py-5 text-sm text-muted-foreground">1994 – 2022 · The throne stood vacant.</li>
              </ul>
              <p className="mt-8 text-sm text-muted-foreground">The Town Obas under the Orimolusi:</p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                {TOWN_OBAS.map((o) => (
                  <li key={o.slug}>
                    <Link to={`/royal/obas/${o.slug}`} className="font-display text-lg text-foreground hover:text-gold-ink">The {o.title}</Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            {related.length > 0 && (
              <Reveal delay={0.1}>
                <p className="label-accent">Related records</p>
                <h2 className="heading-section mb-8">In the Heritage Library</h2>
                <ul className="border-t border-foreground/15">
                  {related.map((p) => (
                    <li key={p.slug} className="border-b border-foreground/15">
                      <Link to={`/library/${p.slug}`} className="group block py-5">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-ink">{p.category}</span>
                        <span className="mt-1 block font-display text-xl font-semibold leading-snug text-foreground group-hover:text-gold-ink">{p.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>
        </section>
      </main>

      <Lightbox images={photos} index={lightbox.index} direction={lightbox.direction} onClose={lightbox.close} onPrev={lightbox.prev} onNext={lightbox.next} />
      <Footer />
      <BackToTop />
    </div>
  );
}
