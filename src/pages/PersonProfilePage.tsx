import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowUpRight, PenLine } from "lucide-react";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import PageHero from "@/components/site/PageHero";
import { PersonCard } from "@/components/site/Blocks";
import { categoryLabel, findPerson, PEOPLE } from "@/data/people";
import seo from "@/config/seo.json";
import NotFound from "./NotFound";

/** One person's permanent profile: biography, contributions, legacy and sources. */
export default function PersonProfilePage() {
  const { slug = "" } = useParams();
  const person = findPerson(slug);
  if (!person) return <NotFound />;
  // Royal profiles live in the Royal Institution section.
  if (person.canonical) return <Navigate to={person.canonical} replace />;

  const path = `/people/profile/${person.slug}`;
  const related = (person.related ?? []).map(findPerson).filter(Boolean) as typeof PEOPLE;
  const sameTown = PEOPLE.filter((p) => p.town === person.town && p.slug !== person.slug && !related.includes(p)).slice(0, 4);
  const bio = person.biography ?? [person.summary];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    description: person.summary,
    jobTitle: person.role,
    homeLocation: { "@type": "Place", name: `${person.town}, Ijebu-Igbo, Ogun State, Nigeria` },
    url: `${seo.siteUrl}${path}`,
    ...(person.photo ? { image: `${seo.siteUrl}${person.photo}` } : {}),
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo
        path={path}
        title={`${person.name} | People of Ijebu-Igbo`}
        description={person.summary}
        image={person.photo}
        type="profile"
        jsonLd={jsonLd}
      />
      <main id="main">
        <PageHero
          eyebrow={`${categoryLabel(person.categories[0])} · ${person.town} · Ogun State`}
          title={person.name}
          intro={person.role}
          crumbs={[{ label: "People", to: "/people" }, { label: categoryLabel(person.categories[0]), to: `/people/${person.categories[0]}` }, { label: person.name }]}
          image={person.photo ? { src: person.photo, alt: person.name, position: person.photoPosition ?? "50% 20%" } : undefined}
        >
          <ul className="flex flex-wrap gap-2">
            {person.categories.map((c) => (
              <li key={c}>
                <Link to={`/people/${c}`} className="inline-flex border border-white/20 px-3 py-1.5 text-xs text-white/80 hover:border-[hsl(var(--gold)/0.7)]">
                  {categoryLabel(c)}
                </Link>
              </li>
            ))}
          </ul>
        </PageHero>

        <section className="section-padding bg-background">
          <div className="container-main grid gap-14 lg:grid-cols-12">
            <article className="space-y-12 lg:col-span-8">
              <div>
                <h2 className="font-display text-[1.9rem] font-semibold text-foreground">Biography</h2>
                <div className="mt-5 space-y-4">
                  {bio.map((b) => (
                    <p key={b} className="text-body">{b}</p>
                  ))}
                </div>
              </div>
              {person.contributions && (
                <div>
                  <h2 className="font-display text-[1.9rem] font-semibold text-foreground">Career &amp; contributions</h2>
                  <ul className="mt-5 list-disc space-y-2 pl-5 text-body marker:text-gold">
                    {person.contributions.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              )}
              {person.legacy && (
                <div>
                  <h2 className="font-display text-[1.9rem] font-semibold text-foreground">Legacy</h2>
                  <p className="mt-5 text-body">{person.legacy}</p>
                </div>
              )}
            </article>

            <aside className="space-y-8 lg:col-span-4">
              <dl className="divide-y divide-foreground/10 border-y border-foreground/10 text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-muted-foreground">Town</dt>
                  <dd className="text-right text-foreground">{person.town}</dd>
                </div>
                {person.dates && (
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">Dates</dt>
                    <dd className="text-right text-foreground">{person.dates}</dd>
                  </div>
                )}
              </dl>
              <div>
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-muted-foreground">Sources</h2>
                <ul className="mt-3 space-y-2">
                  {person.sources.map((s) => (
                    <li key={s.to + s.label}>
                      <Link to={s.to} className="group inline-flex items-start gap-2 text-sm text-foreground hover:text-gold-ink">
                        <ArrowUpRight size={14} className="mt-0.5 shrink-0 text-gold-ink" aria-hidden />
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border border-dashed border-[hsl(var(--gold)/0.6)] bg-[hsl(var(--gold)/0.06)] p-6">
                <p className="font-display text-xl text-foreground">Know more about {person.name.split(" ").slice(-1)[0]}?</p>
                <p className="mt-2 text-sm text-muted-foreground">Send dates, photographs, offices held or a correction, with a source if you have one.</p>
                <Link
                  to={`/contact?topic=contribution&type=corrections&record=${encodeURIComponent(person.name)}`}
                  className="btn-dark mt-5 inline-flex"
                >
                  <PenLine size={15} aria-hidden /> Suggest an addition
                </Link>
              </div>
              <p className="text-xs text-muted-foreground">
                Permanent address: <span className="break-all text-foreground">{seo.siteUrl}{path}</span>
              </p>
            </aside>
          </div>
        </section>

        {(related.length > 0 || sameTown.length > 0) && (
          <section className="py-14 sm:py-20 bg-surface">
            <div className="container-main">
              <h2 className="mb-8 border-t border-foreground/15 pt-6 font-display text-[1.8rem] font-semibold text-foreground">
                {related.length ? "Related people" : `Also from ${person.town}`}
              </h2>
              <ul className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
                {[...related, ...sameTown].slice(0, 4).map((p) => (
                  <li key={p.slug}>
                    <PersonCard person={p} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
