import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Download, Plus, Search } from "lucide-react";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import PageHero from "@/components/site/PageHero";
import { EmptyBlock, PersonCard } from "@/components/site/Blocks";
import { TopicShelfSection } from "@/components/site/TopicShelf";
import { PEOPLE, PEOPLE_CATEGORIES, PERSON_FIELDS } from "@/data/people";
import { PEOPLE_SHELVES } from "@/data/topics";
import { findSection } from "@/lib/sitemap";
import { cn } from "@/lib/utils";
import NotFound from "./NotFound";

const count = (key: string) => PEOPLE.filter((p) => p.categories.includes(key as never)).length;

/**
 * People of Ijebu-Igbo: a searchable directory with a permanent page for each
 * category (/people/<category>). Entries come only from records already on
 * the site; empty categories say so and invite submissions.
 */
export default function PeoplePage() {
  const { category } = useParams();
  const section = findSection("/people")!;
  const cat = category ? PEOPLE_CATEGORIES.find((c) => c.key === category) : undefined;
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PEOPLE.filter(
      (p) =>
        (!cat || p.categories.includes(cat.key)) &&
        (!q || [p.name, p.role, p.town, p.summary].some((f) => f.toLowerCase().includes(q))),
    );
  }, [cat, query]);

  if (category && !cat) return <NotFound />;

  const path = cat ? `/people/${cat.key}` : "/people";
  const heroes = PEOPLE.filter((p) => p.categories.includes("heroes"));
  const political = PEOPLE.filter((p) => p.categories.some((c) => c === "politicians" || c === "political-leaders" || c === "public-office-holders"));

  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo
        path={path}
        title={cat ? `${cat.label} | People of Ijebu-Igbo` : undefined}
        description={cat ? `${cat.note}. Part of the People of Ijebu-Igbo directory.` : undefined}
        image={section.image}
      />
      <main id="main">
        <PageHero
          eyebrow={section.pillar ?? "Our People"}
          title={cat ? cat.label : section.title}
          intro={cat ? cat.note : section.intro}
          crumbs={cat ? [{ label: "People", to: "/people" }, { label: cat.label }] : [{ label: "People" }]}
          backdrop={section.image}
        >
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/contact?topic=contribution&type=person" className="btn-primary">
              <Plus size={15} aria-hidden /> Suggest a person
            </Link>
            <a href="/people-template.csv" download className="btn-outline-light">
              <Download size={15} aria-hidden /> Records template (CSV)
            </a>
          </div>
        </PageHero>

        {/* Directory */}
        <section className="section-padding bg-background" aria-labelledby="directory-title">
          <div className="container-main">
            <div className="grid gap-6 border-t border-foreground/15 pt-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-6">
                <p className="label-accent">The directory</p>
                <h2 id="directory-title" className="heading-section">
                  {cat ? `${results.length} ${results.length === 1 ? "person" : "people"} recorded` : "Find a person"}
                </h2>
              </div>
              <label className="relative block lg:col-span-5 lg:col-start-8">
                <span className="sr-only">Search people</span>
                <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by name, role or town"
                  className="h-12 w-full min-w-0 border border-border bg-card pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground"
                />
              </label>
            </div>

            <nav aria-label="People categories" className="mt-8">
              <ul className="flex flex-wrap gap-2">
                <li>
                  <Link
                    to="/people"
                    aria-current={!cat ? "page" : undefined}
                    className={cn("inline-flex items-center gap-2 border px-3.5 py-2 text-sm", !cat ? "border-foreground bg-foreground text-background" : "border-border text-foreground hover:border-[hsl(var(--gold)/0.7)]")}
                  >
                    Everyone <span className="text-xs opacity-60">{PEOPLE.length}</span>
                  </Link>
                </li>
                {PEOPLE_CATEGORIES.map((c) => {
                  const n = count(c.key);
                  const active = cat?.key === c.key;
                  return (
                    <li key={c.key}>
                      <Link
                        to={`/people/${c.key}`}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "inline-flex items-center gap-2 border px-3.5 py-2 text-sm",
                          active ? "border-foreground bg-foreground text-background" : "border-border hover:border-[hsl(var(--gold)/0.7)]",
                          !active && (n ? "text-foreground" : "text-muted-foreground"),
                        )}
                      >
                        {c.label} <span className="text-xs opacity-60">{n || "new"}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {results.length > 0 ? (
              <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
                {results.map((p) => (
                  <li key={p.slug}>
                    <PersonCard person={p} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-10">
                <EmptyBlock
                  block={{
                    type: "empty",
                    title: query ? `Nobody matches “${query}” yet` : `${cat?.label ?? "This category"} is being documented`,
                    body: "Profiles are added once their facts can be checked against documents, publications or people who can confirm them. Living people are listed with their consent.",
                    contribute: "person",
                    needs: PERSON_FIELDS.slice(0, 6),
                  }}
                />
              </div>
            )}
          </div>
        </section>

        {!cat && (
          <>
            <section className="section-padding bg-royal text-ivory" aria-labelledby="heroes-title">
              <div className="container-main grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="label-accent">Historical heroes &amp; legends</p>
                  <h2 id="heroes-title" className="heading-section text-ivory">Those whose legacies shaped the kingdom</h2>
                  <p className="mt-5 text-sm leading-relaxed text-white/65">
                    Founders, pioneers and figures remembered in oral history and the royal records. More are added as their stories are documented.
                  </p>
                  <Link to="/people/heroes" className="link-gold mt-6 text-sm text-gold-light">All heroes &amp; legends</Link>
                </div>
                <ul className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:col-span-8">
                  {heroes.map((p) => (
                    <li key={p.slug}>
                      <PersonCard person={p} />
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="section-padding bg-surface" aria-labelledby="politics-title">
              <div className="container-main grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="label-accent">Political history</p>
                  <h2 id="politics-title" className="heading-section">Public service, on the record</h2>
                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                    Offices held, years of service and public contributions, documented factually and without party preference: legislators,
                    commissioners, local government chairmen, councillors, appointees and party leaders.
                  </p>
                </div>
                <div className="lg:col-span-8">
                  {political.length > 0 && (
                    <ul className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
                      {political.map((p) => (
                        <li key={p.slug}>
                          <PersonCard person={p} />
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-8">
                    <EmptyBlock
                      block={{
                        type: "empty",
                        title: "The political record is being compiled",
                        body: "Each entry will give the office, the years and a source. Records come from official gazettes, legislative records, published reports and the people who served.",
                        contribute: "person",
                        needs: ["Name and office held", "Years of service", "Constituency or ward", "Source for each office"],
                      }}
                    />
                  </div>
                </div>
              </div>
            </section>

            {PEOPLE_SHELVES.map((s, i) => (
              <TopicShelfSection key={s.id} shelf={s} index={i} tone={i % 2 ? "surface" : "light"} />
            ))}
          </>
        )}
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
