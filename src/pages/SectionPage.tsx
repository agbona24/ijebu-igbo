import { Link, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import PageHero from "@/components/site/PageHero";
import ContributeSection from "@/components/home/ContributeSection";
import { BlockList } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/primitives";
import { findPage, findSection, type Section } from "@/lib/sitemap";
import { cn } from "@/lib/utils";
import NotFound from "./NotFound";

/** Sibling pages of a section, as a row of chips under the page header. */
function SectionNav({ section, current }: { section: Section; current: string }) {
  const pages = (section.pages ?? []).filter((p) => !p.redirect);
  return (
    <nav aria-label={`${section.title} pages`} className="border-t border-white/10 pt-5 sm:mt-10 sm:pt-6">
      <ol className="scrollbar-hide -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        <li>
          <Link
            to={section.path}
            aria-current={current === section.path ? "page" : undefined}
            className={cn(
              "inline-flex min-h-[44px] items-center whitespace-nowrap border px-4 py-2 text-sm transition-colors sm:min-h-0",
              current === section.path ? "border-accent bg-accent text-royal" : "border-white/15 text-white/75 hover:border-[hsl(var(--gold)/0.7)] hover:text-white",
            )}
          >
            Overview
          </Link>
        </li>
        {pages.map((p) => (
          <li key={p.path}>
            <Link
              to={p.path}
              aria-current={current === p.path ? "page" : undefined}
              className={cn(
                "inline-flex min-h-[44px] items-center whitespace-nowrap border px-4 py-2 text-sm transition-colors sm:min-h-0",
                current === p.path ? "border-accent bg-accent text-royal" : "border-white/15 text-white/75 hover:border-[hsl(var(--gold)/0.7)] hover:text-white",
              )}
            >
              {p.title}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Shell({ path, image, children }: { path: string; image?: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo path={path} image={image} />
      <main id="main">{children}</main>
      <Footer />
      <BackToTop />
    </div>
  );
}

/** Section landing page: what the section holds, as a grid of its pages. */
function Overview({ section }: { section: Section }) {
  const pages = (section.pages ?? []).filter((p) => !p.redirect);
  return (
    <Shell path={section.path} image={section.image}>
      <PageHero
        eyebrow={section.pillar ?? section.label}
        title={section.title}
        intro={section.intro}
        crumbs={[{ label: section.title }]}
        backdrop={section.image}
      />
      <section className="section-padding bg-background">
        <div className="container-main">
          <ul className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {pages.map((p, i) => (
              <li key={p.path} className="bg-background">
                <Reveal delay={0.03 * (i % 3)} className="h-full">
                  <Link to={p.path} className="group relative flex h-full flex-col p-4 pr-12 transition-colors hover:bg-surface sm:p-8">
                    <span className="hidden text-[10px] font-semibold tracking-[0.24em] text-gold-ink sm:block">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display text-[1.2rem] sm:mt-4 sm:text-[1.6rem] leading-tight text-foreground group-hover:text-gold-ink">{p.title}</span>
                    {(p.intro ?? p.note) && <span className="mt-1 line-clamp-2 text-sm leading-relaxed sm:mt-3 sm:line-clamp-none text-muted-foreground">{p.intro ?? p.note}</span>}
                    <ArrowRight size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gold-ink sm:hidden" aria-hidden />
                    <span className="mt-auto hidden items-center gap-2 pt-6 text-[11px] sm:inline-flex font-semibold uppercase tracking-[0.2em] text-foreground">
                      Open <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ContributeSection />
    </Shell>
  );
}

/**
 * Generic page for every section page that has no dedicated component: header,
 * sibling navigation and the content blocks declared in sitemap.json.
 */
export default function SectionPage({ path: forced }: { path?: string }) {
  const { pathname } = useLocation();
  const path = forced ?? pathname.replace(/\/+$/, "") ?? "/";
  const section = findSection(path);
  if (section) return <Overview section={section} />;

  const page = findPage(path);
  if (!page) return <NotFound />;
  const s = page.section;
  return (
    <Shell path={page.path} image={s.image}>
      <PageHero
        eyebrow={s.title}
        title={page.title}
        intro={page.intro}
        crumbs={[{ label: s.title, to: s.path }, { label: page.title }]}
        backdrop={s.image}
      >
        <SectionNav section={s} current={page.path} />
      </PageHero>
      <BlockList blocks={page.blocks ?? []} />
      {/* A page whose own "being documented" block already asks for contributions needs no second ask. */}
      {!(page.blocks ?? []).some((b) => b.type === "empty" && b.contribute) && <ContributeSection />}
    </Shell>
  );
}
