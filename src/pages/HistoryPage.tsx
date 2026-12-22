import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import PageHero from "@/components/site/PageHero";
import ContributeSection from "@/components/home/ContributeSection";
import { Img, Reveal, SectionHeader } from "@/components/site/primitives";
import { ERAS, TIMELINE, type TimelineEntry } from "@/data/timeline";
import { TOWNS } from "@/data/towns";
import { BLOG_POSTS } from "@/data/blogPosts";
import { cn } from "@/lib/utils";

const eraId = (name: string) => name.toLowerCase().replace(/\s+/g, "-");
const townName = (key: string) => TOWNS.find((t) => t.key === key)?.name ?? key;

const CULTURE_SHELVES = ["Festivals & Culture", "Culture", "Language & Culture", "Heritage & Landmarks", "Notable People"];

function Entry({ e, index }: { e: TimelineEntry; index: number }) {
  const flip = index % 2 === 1;
  return (
    <Reveal>
      <article className="relative grid gap-2 border-t border-foreground/15 py-5 md:py-7 md:grid-cols-12 md:gap-10 md:py-9">
        {/* Date column */}
        <div className="md:col-span-3">
          <p className="font-display text-[clamp(1.2rem,0.4rem+3vw,3rem)] italic leading-none text-gold-ink tabular-nums">{e.date}</p>
        </div>

        {/* Text */}
        <div className={cn("md:col-span-6 lg:col-span-5", e.image && flip && "md:order-3")}>
          <h3 className="font-display text-[1.35rem] font-semibold leading-tight text-foreground sm:text-[2rem]">{e.title}</h3>
          <p className="mt-2 text-[15px] sm:mt-4 leading-relaxed text-foreground/75 sm:text-base">{e.description}</p>

          {(e.people?.length || e.towns?.length) && (
            <dl className="mt-3 grid gap-2 text-sm sm:mt-6 sm:gap-3">
              {e.people?.length ? (
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground pt-0.5">Personalities</dt>
                  <dd className="text-foreground/80">{e.people.join(" · ")}</dd>
                </div>
              ) : null}
              {e.towns?.length ? (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">Towns</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {e.towns.map((k) => (
                      <Link key={k} to={`/${k}`} className="border border-foreground/15 px-2.5 py-1.5 text-xs sm:px-2 sm:py-0.5 text-foreground/80 hover:border-accent hover:text-foreground">
                        {townName(k)}
                      </Link>
                    ))}
                  </dd>
                </div>
              ) : null}
            </dl>
          )}

          {e.link && (
            <Link to={e.link.to} className="link-gold mt-4 sm:mt-6 text-foreground">
              {e.link.label} <ArrowRight size={13} aria-hidden />
            </Link>
          )}
        </div>

        {/* Image */}
        {e.image ? (
          <figure className={cn("mt-2 md:col-span-3 md:mt-0 lg:col-span-4", flip && "md:order-2")}>
            <div className="aspect-[16/10] overflow-hidden bg-surface sm:aspect-[4/3]">
              <Img src={e.image.src} alt={e.image.alt} position={e.image.position} />
            </div>
            <figcaption className="mt-2 text-xs text-muted-foreground">{e.image.alt}</figcaption>
          </figure>
        ) : (
          <div className="hidden md:col-span-4 md:block" aria-hidden />
        )}
      </article>
    </Reveal>
  );
}

export default function HistoryPage() {
  const [town, setTown] = useState<string>("all");

  const entries = useMemo(
    () => (town === "all" ? TIMELINE : TIMELINE.filter((e) => e.towns?.includes(town))),
    [town],
  );

  const shelves = CULTURE_SHELVES.map((c) => ({
    c,
    posts: BLOG_POSTS.filter((p) => p.category === c),
  })).filter((s) => s.posts.length);

  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo path="/heritage/timeline" image="/images/hero/oba-adeboye-640.webp" />
      <main id="main">
        <PageHero
          eyebrow="History & Culture"
          title={<>A historical <span className="italic text-gold-light">journey</span></>}
          crumbs={[{ label: "History & Culture" }]}
          intro="From five hunting camps to a kingdom of seven towns — the documented milestones, personalities and places of Ijebu-Igbo. Undated oral history is marked as such."
          backdrop="/images/hero/aafin-orimolusi-palace-960.webp"
        />

        {/* Chapter navigation */}
        <nav aria-label="Chapters" className="sticky top-16 z-30 border-b border-foreground/10 bg-background/95 backdrop-blur">
          <div className="container-main">
            <ol className="scrollbar-hide -mx-5 flex gap-1 overflow-x-auto px-5 md:mx-0 md:px-0">
              {ERAS.map((era, i) => (
                <li key={era.name} className="shrink-0">
                  <a href={`#${eraId(era.name)}`} className="flex items-baseline gap-2 px-3 py-4 text-sm text-foreground/70 hover:text-foreground">
                    <span className="text-[10px] font-semibold tracking-[0.2em] text-gold-ink">{["I", "II", "III", "IV", "V"][i]}</span>
                    {era.name}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <section className="section-padding bg-background" aria-label="Timeline">
          <div className="container-main">
            {/* Town filter */}
            <Reveal className="scrollbar-hide -mx-5 mb-2 flex items-center gap-2 overflow-x-auto px-5 sm:mx-0 sm:mb-12 sm:flex-wrap sm:px-0">
              <span className="mr-2 hidden text-[11px] sm:inline font-semibold uppercase tracking-[0.22em] text-muted-foreground">Filter by town</span>
              {[{ key: "all", name: "All towns" }, ...TOWNS].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTown(t.key)}
                  aria-pressed={town === t.key}
                  className={cn(
                    "min-h-[44px] shrink-0 border sm:min-h-[40px] px-3.5 text-[13px] transition-colors",
                    town === t.key ? "border-foreground bg-foreground text-background" : "border-foreground/15 text-foreground/75 hover:border-foreground/40",
                  )}
                >
                  {t.name}
                </button>
              ))}
            </Reveal>

            {ERAS.map((era, ei) => {
              const list = entries.filter((e) => e.era === era.name);
              if (!list.length) return null;
              return (
                <div key={era.name} id={eraId(era.name)} className="scroll-mt-36 pb-6">
                  <Reveal className="grid gap-1 pb-4 pt-6 sm:gap-4 sm:pb-6 sm:pt-8 md:grid-cols-12">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-ink md:col-span-3">
                      Chapter {["I", "II", "III", "IV", "V"][ei]} · {era.span}
                    </p>
                    <div className="md:col-span-9">
                      <h2 className="heading-section">{era.name}</h2>
                      <p className="mt-3 text-body">{era.summary}</p>
                    </div>
                  </Reveal>
                  {list.map((e, i) => (
                    <Entry key={e.id} e={e} index={i} />
                  ))}
                </div>
              );
            })}

            {entries.length === 0 && (
              <p className="py-16 text-center text-body">No dated records for this town yet. <Link className="underline" to="/contribute">Help us add them.</Link></p>
            )}

            <Reveal className="border-t border-foreground/15 pt-10">
              <p className="font-display text-2xl italic text-foreground/70">The record continues…</p>
              <p className="mt-2 text-body">Have a date, a document or an account that belongs here? <Link to="/contribute" className="font-medium text-foreground underline decoration-[hsl(var(--gold))] underline-offset-4">Contribute to the timeline</Link>.</p>
            </Reveal>
          </div>
        </section>

        {/* Culture */}
        <section aria-labelledby="culture" className="section-padding bg-surface">
          <div className="container-main">
            <SectionHeader
              eyebrow="Culture & Tradition"
              title={<span id="culture">Festivals, language and living tradition</span>}
              intro="Ojude Oba, the Agemo, the Osugbo, oriki and the Yoruba of Ijebu-Igbo — explored in the Heritage Library."
              action={{ to: "/library", label: "Enter the Heritage Library" }}
            />
            <div className="grid gap-8 md:grid-cols-2 sm:gap-10 lg:grid-cols-3">
              {shelves.map(({ c, posts }) => (
                <Reveal key={c}>
                  <h3 className="flex items-baseline justify-between border-b border-foreground/20 pb-3 font-display text-xl font-semibold text-foreground sm:text-2xl">
                    {c} <span className="font-sans text-xs text-muted-foreground tabular-nums">{posts.length}</span>
                  </h3>
                  <ul>
                    {posts.slice(0, 4).map((p) => (
                      <li key={p.slug} className="border-b border-foreground/10">
                        <Link to={`/library/${p.slug}`} className="group flex items-start justify-between gap-4 py-3.5 text-[15px] text-foreground/80 hover:text-foreground">
                          {p.title}
                          <ArrowUpRight size={14} className="mt-1 shrink-0 text-gold-ink opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link to={`/library?category=${encodeURIComponent(c)}`} className="link-gold mt-4 text-foreground">
                    All in {c} <ArrowRight size={13} aria-hidden />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <ContributeSection />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
