import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Crown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import PageHero from "@/components/site/PageHero";
import Lightbox, { useLightbox } from "@/components/Lightbox";
import { Img, Reveal } from "@/components/site/primitives";
import { findTownOba, TOWN_OBAS } from "@/data/towns";
import { ARCHIVE } from "@/data/gallery";
import { BLOG_POSTS } from "@/data/blogPosts";
import NotFound from "@/pages/NotFound";
import seo from "@/config/seo.json";

/** Profile page for each Town Oba. Content comes only from documented records. */
export default function ObaProfilePage() {
  const { slug = "" } = useParams();
  const oba = findTownOba(slug);

  const photos = useMemo(() => {
    if (!oba) return [];
    const own = [{ src: oba.portrait, alt: oba.fullName }];
    if (oba.olori) own.push({ src: oba.olori.photo, alt: oba.olori.name });
    const townPhotos = ARCHIVE.filter((a) => a.town === oba.town.key && !a.video && a.src !== oba.portrait && a.src !== oba.olori?.photo)
      .slice(0, 6)
      .map((a) => ({ src: a.src, alt: a.caption ?? a.alt }));
    return [...own, ...townPhotos];
  }, [oba]);

  const related = useMemo(() => {
    if (!oba) return [];
    const needles = [oba.title.toLowerCase(), oba.town.name.toLowerCase()];
    return BLOG_POSTS.filter((p) => {
      const hay = `${p.title} ${p.excerpt}`.toLowerCase();
      return needles.some((n) => hay.includes(n));
    }).slice(0, 4);
  }, [oba]);

  const lightbox = useLightbox(photos);

  if (!oba) return <NotFound />;

  const others = TOWN_OBAS.filter((o) => o.slug !== oba.slug);
  const url = `${seo.siteUrl}/obas/${oba.slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: oba.fullName,
      jobTitle: `${oba.title} of ${oba.town.name}`,
      image: `${seo.siteUrl}${oba.portrait}`,
      url,
      description: oba.intro,
      affiliation: { "@type": "Organization", name: "Ijebu-Igbo Council of Obas" },
      homeLocation: { "@type": "Place", name: `${oba.town.name}, Ijebu-Igbo, Ogun State, Nigeria` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: seo.siteUrl },
        { "@type": "ListItem", position: 2, name: "The Obas", item: `${seo.siteUrl}/obas` },
        { "@type": "ListItem", position: 3, name: `The ${oba.title} of ${oba.town.name}`, item: url },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo path={`/royal/obas/${oba.slug}`} image={oba.portrait} type="profile" jsonLd={jsonLd} />
      <main id="main">
        <PageHero
          eyebrow={`The ${oba.title} of ${oba.town.name}`}
          title={oba.shortName}
          crumbs={[{ label: "The Obas", to: "/royal/obas" }, { label: `The ${oba.title}` }]}
          intro={<p>{oba.fullName}</p>}
          image={{ src: oba.portrait, alt: oba.fullName, position: oba.portraitPosition, crop: oba.portraitCrop }}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <Link to={oba.town.slug} className="btn-primary">
              Explore {oba.town.name} <ArrowRight size={15} aria-hidden />
            </Link>
            <a href="#record" className="link-gold self-start py-2 text-ivory hover:text-gold-light sm:self-auto">
              Read the record
            </a>
          </div>
        </PageHero>

        {/* At a glance + introduction */}
        <section id="record" className="section-padding bg-background">
          <div className="container-main grid gap-9 sm:gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <dl className="border-t border-foreground/15 text-sm">
                {[
                  ["Royal title", oba.title],
                  ["Town", oba.town.name],
                  ["Institution", oba.town.institution],
                  ["Style", "His Royal Highness"],
                  ...(oba.town.baales ? [["Baales recorded", String(oba.town.baales)]] : []),
                  ...(oba.olori ? [["Olori", oba.olori.name.split(" — ")[0]]] : []),
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-3 border-b border-foreground/15 py-3 sm:py-4">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{k}</dt>
                    <dd className="text-foreground">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <div className="lg:col-span-8">
              <Reveal>
                <p className="label-accent">Biography</p>
                <p className="font-display text-[clamp(1.3rem,0.95rem+1.4vw,2.3rem)] leading-[1.3] sm:leading-[1.2] text-foreground">{oba.intro}</p>
              </Reveal>

              {oba.biography ? (
                <Reveal delay={0.1} className="mt-6 max-w-[68ch] space-y-5 text-[16px] leading-[1.7] sm:mt-10 sm:space-y-6 sm:text-[17px] sm:leading-[1.8] text-foreground/80">
                  {oba.biography.map((p, i) => (
                    <p key={i} className={i === 0 ? "drop-cap" : undefined}>{p}</p>
                  ))}
                </Reveal>
              ) : (
                <Reveal delay={0.1} className="mt-10 border border-dashed border-foreground/25 bg-card p-6 sm:p-8">
                  <p className="font-display text-2xl text-foreground">This biography is still being documented.</p>
                  <p className="mt-3 max-w-xl text-body">
                    The archive does not yet hold a verified biography, royal history or list of contributions for the
                    {" "}{oba.title}. If you hold records, photographs or accounts, please help complete this profile —
                    every submission is reviewed before publication.
                  </p>
                  <Link to={`/contact?topic=contribution&type=corrections&record=${encodeURIComponent(`The ${oba.title} of ${oba.town.name}`)}`} className="btn-dark mt-6">
                    Contribute to this profile <ArrowUpRight size={14} aria-hidden />
                  </Link>
                </Reveal>
              )}
            </div>
          </div>
        </section>

        {/* Milestones */}
        {oba.milestones && (
          <section aria-labelledby="milestones" className="section-padding bg-surface">
            <div className="container-main">
              <Reveal>
                <p className="label-accent">Royal history</p>
                <h2 id="milestones" className="heading-section mb-6 sm:mb-12">Milestones of the reign</h2>
              </Reveal>
              <ol className="grid border-t border-foreground/15 sm:grid-cols-2 lg:grid-cols-3">
                {oba.milestones.map((m, i) => (
                  <Reveal key={i} delay={(i % 3) * 0.06}>
                    <li className="grid h-full grid-cols-[6.5rem_1fr] items-baseline gap-3 border-b border-foreground/15 py-3.5 sm:block sm:py-7 sm:pr-6">
                      <p className="font-display text-lg italic text-gold-ink sm:text-3xl tabular-nums">{m.year}</p>
                      <p className="text-[15px] leading-snug sm:mt-2 sm:leading-relaxed text-foreground/80">{m.event}</p>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* Holders of the stool */}
        {oba.pastRulers && (
          <section aria-labelledby="rulers" className="section-padding bg-royal text-ivory grain relative">
            <div className="container-main relative z-10">
              <Reveal className="on-dark">
                <p className="label-accent">Historical record</p>
                <h2 id="rulers" className="heading-section text-ivory mb-6 sm:mb-12">The rulers of {oba.town.name}</h2>
              </Reveal>
              {/* Phones: a list. The five-column table does not fit and hid the years off-screen. */}
              <ol className="border-t border-white/15 sm:hidden">
                {oba.pastRulers.map((r) => (
                  <li key={r.no} className="grid grid-cols-[1.75rem_1fr_auto] items-baseline gap-2 border-b border-white/10 py-3">
                    <span className="font-display tabular-nums text-gold-light">{r.no}</span>
                    <span className="min-w-0">
                      <span className={`block font-display text-[1.05rem] leading-snug ${r.current ? "text-gold-light" : "text-ivory"}`}>{r.title} {r.name}</span>
                      {(r.house ?? r.note) && <span className="block text-[13px] leading-snug text-white/60">{r.house ?? r.note}</span>}
                    </span>
                    <span className="max-w-[6.5rem] text-right text-[13px] tabular-nums text-white/70">{r.years}</span>
                  </li>
                ))}
              </ol>
              <div className="hidden overflow-x-auto sm:block">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <caption className="sr-only">Recorded heads of {oba.town.name}, in order</caption>
                  <thead>
                    <tr className="border-b border-white/15 text-[11px] uppercase tracking-[0.2em] text-white/45">
                      <th scope="col" className="py-3 pr-4 font-semibold">No.</th>
                      <th scope="col" className="py-3 pr-4 font-semibold">Title</th>
                      <th scope="col" className="py-3 pr-4 font-semibold">Name</th>
                      <th scope="col" className="py-3 pr-4 font-semibold">{oba.pastRulers.some((r) => r.house) ? "House" : "Note"}</th>
                      <th scope="col" className="py-3 font-semibold">Years</th>
                    </tr>
                  </thead>
                  <tbody>
                    {oba.pastRulers.map((r) => (
                      <tr key={r.no} className={`border-b border-white/10 align-top ${r.current ? "text-gold-light" : "text-white/80"}`}>
                        <td className="py-4 pr-4 font-display text-lg tabular-nums">{r.no}</td>
                        <td className="py-4 pr-4">{r.title}</td>
                        <td className="py-4 pr-4 font-display text-lg text-ivory">{r.name}</td>
                        <td className="py-4 pr-4 text-white/60">{r.house ?? r.note ?? "—"}</td>
                        <td className="py-4 whitespace-nowrap tabular-nums">{r.years}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* Photographs */}
        <section aria-labelledby="photos" className="section-padding bg-background">
          <div className="container-main">
            <Reveal>
              <p className="label-accent">Photographs</p>
              <h2 id="photos" className="heading-section mb-6 sm:mb-10">From the archive</h2>
            </Reveal>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {photos.map((p, i) => (
                <li key={p.src}>
                  <button
                    type="button"
                    onClick={() => lightbox.open(i)}
                    className="group block aspect-[4/5] w-full overflow-hidden bg-surface"
                    aria-label={`Enlarge photograph: ${p.alt}`}
                  >
                    <Img src={p.src} alt={p.alt} position="50% 20%" className="transition-transform duration-700 group-hover:scale-105" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Related records */}
        {related.length > 0 && (
          <section aria-labelledby="related" className="section-padding bg-card">
            <div className="container-main">
              <Reveal>
                <p className="label-accent">Related records</p>
                <h2 id="related" className="heading-section mb-6 sm:mb-10">In the Heritage Library</h2>
              </Reveal>
              <ul className="grid gap-x-8 border-t border-foreground/15 sm:grid-cols-2">
                {related.map((p) => (
                  <li key={p.slug} className="border-b border-foreground/15">
                    <Link to={`/library/${p.slug}`} className="group flex items-start justify-between gap-6 py-4 sm:py-6">
                      <span>
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-ink">{p.category}</span>
                        <span className="mt-1.5 block font-display text-lg font-semibold leading-snug sm:text-xl text-foreground group-hover:text-gold-ink">{p.title}</span>
                      </span>
                      <ArrowUpRight size={16} className="mt-1 shrink-0 text-gold-ink" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Other Obas */}
        <section aria-labelledby="others" className="border-t border-foreground/10 bg-background py-9 sm:py-14">
          <div className="container-main">
            <h2 id="others" className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-muted-foreground">
              The Council of Obas
            </h2>
            <ul className="mt-5 grid sm:flex sm:flex-wrap sm:gap-x-8 sm:gap-y-3">
              <li>
                <Link to="/royal/orimolusi/jaiyeoba-adebajo" className="inline-flex min-h-[44px] items-center gap-2 font-display text-lg sm:min-h-0 sm:text-xl text-foreground hover:text-gold-ink">
                  <Crown size={14} className="text-gold" aria-hidden /> The Orimolusi
                </Link>
              </li>
              {others.map((o) => (
                <li key={o.slug}>
                  <Link to={`/royal/obas/${o.slug}`} className="inline-flex min-h-[44px] items-center gap-1.5 font-display text-lg text-foreground sm:min-h-0 sm:text-xl hover:text-gold-ink">
                    The {o.title} <span className="text-muted-foreground">· {o.town.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Lightbox images={photos} index={lightbox.index} direction={lightbox.direction} onClose={lightbox.close} onPrev={lightbox.prev} onNext={lightbox.next} />
      <Footer />
      <BackToTop />
    </div>
  );
}
