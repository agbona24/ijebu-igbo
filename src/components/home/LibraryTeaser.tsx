import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Img, Reveal, SectionHeader } from "@/components/site/primitives";
import { BLOG_POSTS } from "@/data/blogPosts";
import { Tilt3D } from "@/components/site/cinema";

const FEATURED = "who-is-the-orimolusi-of-ijebu-igbo";
const LIST = [
  "seven-town-obas-of-ijebu-igbo",
  "how-orimolusi-got-its-name",
  "ijebu-igbo-sharing-formula-3-2-2-2-1",
];

/** Heritage Library teaser: one lead story, three companions, and the shelves. */
export default function LibraryTeaser() {
  const lead = BLOG_POSTS.find((p) => p.slug === FEATURED) ?? BLOG_POSTS[0];
  const list = LIST.map((s) => BLOG_POSTS.find((p) => p.slug === s)).filter(Boolean) as typeof BLOG_POSTS;
  const shelves = Array.from(
    BLOG_POSTS.reduce((m, p) => m.set(p.category, (m.get(p.category) ?? 0) + 1), new Map<string, number>()),
  ).sort((a, b) => b[1] - a[1]);

  return (
    <section aria-labelledby="library-title" className="section-padding bg-background">
      <div className="container-main">
        <SectionHeader
          eyebrow="The Heritage Library"
          title={<span id="library-title">Histories, records &amp; accounts</span>}
          intro="Articles on kingship, the towns, culture, language and the people of Ijebu-Igbo — written from documented records and oral tradition."
          action={{ to: "/library", label: `Browse all ${BLOG_POSTS.length} articles` }}
        />

        <div className="grid gap-6 sm:gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Lead */}
          <Reveal className="lg:col-span-7">
            <article className="group">
              <Tilt3D max={6} className="shadow-[0_40px_70px_-40px_rgba(0,0,0,0.5)]">
              <Link to={`/library/${lead.slug}`} tabIndex={-1} aria-hidden className="block aspect-[16/10] overflow-hidden bg-surface">
                <Img src={lead.image} alt="" position="50% 25%" className="transition-transform duration-1000 group-hover:scale-[1.03]" />
              </Link>
              </Tilt3D>
              <p className="mt-4 text-[11px] sm:mt-6 font-semibold uppercase tracking-[0.22em] text-gold-ink">{lead.category}</p>
              <h3 className="mt-2 font-display text-[1.6rem] sm:mt-3 font-semibold leading-[1.08] text-foreground sm:text-[2.6rem]">
                <Link to={`/library/${lead.slug}`} className="hover:text-gold-ink transition-colors">{lead.title}</Link>
              </h3>
              <p className="mt-3 max-w-2xl sm:mt-4 text-lead">{lead.excerpt}</p>
            </article>
          </Reveal>

          {/* Companions + shelves */}
          <div className="min-w-0 lg:col-span-5">
            <ol className="border-t border-foreground/15">
              {list.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.06}>
                  <li className="border-b border-foreground/15">
                    <Link to={`/library/${p.slug}`} className="group grid grid-cols-[2.25rem_1fr] gap-3 py-4 sm:py-6">
                      <span className="font-num text-xl text-gold-ink tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      <span>
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">{p.category}</span>
                        <span className="mt-1.5 block font-display text-[1.15rem] sm:text-[1.35rem] font-semibold leading-snug text-foreground group-hover:text-gold-ink">
                          {p.title}
                        </span>
                      </span>
                    </Link>
                  </li>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={0.2} className="mt-7 sm:mt-10">
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-muted-foreground">Library shelves</h3>
              <ul className="scrollbar-hide -mx-5 mt-3 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:mt-4 sm:flex-wrap sm:px-0">
                {shelves.map(([cat, n]) => (
                  <li key={cat} className="shrink-0">
                    <Link
                      to={`/library?category=${encodeURIComponent(cat)}`}
                      className="inline-flex min-h-[44px] sm:min-h-[40px] items-center gap-2 border border-foreground/15 bg-card px-3.5 text-[13px] text-foreground/80 transition-colors hover:border-accent hover:text-foreground"
                    >
                      {cat} <span className="text-muted-foreground tabular-nums">{n}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link to="/library" className="link-gold mt-8 !hidden text-foreground sm:!inline-flex">
                Enter the library <ArrowRight size={14} aria-hidden />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
