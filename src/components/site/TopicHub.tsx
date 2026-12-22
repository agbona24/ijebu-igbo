import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import PageHero, { type Crumb } from "@/components/site/PageHero";
import { TopicShelfSection } from "@/components/site/TopicShelf";
import ContributeSection from "@/components/home/ContributeSection";
import type { TopicShelf } from "@/data/topics";
import { posts } from "@/data/topics";

/** Shared layout for portal hub pages (Culture, People): hero, chapter index, shelves. */
export default function TopicHub({
  path,
  eyebrow,
  title,
  intro,
  crumbs,
  backdrop,
  image,
  shelves,
  feature,
}: {
  path: string;
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  crumbs: Crumb[];
  backdrop?: string;
  image?: { src: string; alt: string; position?: string };
  shelves: TopicShelf[];
  /** Optional block rendered between the chapter index and the first shelf. */
  feature?: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo path={path} />
      <main id="main">
        <PageHero eyebrow={eyebrow} title={title} intro={intro} crumbs={crumbs} backdrop={backdrop} image={image}>
          <nav aria-label="On this page" className="border-t border-white/10 pt-5 sm:mt-10 sm:pt-6">
            <ol className="scrollbar-hide -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:gap-y-3 sm:px-0">
              {shelves.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap border border-white/15 px-4 py-2.5 sm:min-h-0 sm:items-baseline text-sm text-white/80 transition-colors hover:border-[hsl(var(--gold)/0.7)] hover:text-white"
                  >
                    <span className="text-[10px] font-semibold tracking-[0.2em] text-gold-light">{String(i + 1).padStart(2, "0")}</span>
                    {s.eyebrow}
                    <span className="text-xs text-white/40">
                      {posts(s.slugs).length || (s.empty ? "new" : "")}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </PageHero>
        {feature}
        {shelves.map((s, i) => (
          <TopicShelfSection key={s.id} shelf={s} index={i} tone={i % 2 ? "surface" : "light"} />
        ))}
        <section className="section-padding bg-background pt-0">
          <div className="container-main">
            <p className="text-sm text-muted-foreground">
              Looking for something else? Browse the full{" "}
              <Link to="/library" className="link-gold text-foreground">Heritage Library</Link> or the{" "}
              <Link to="/gallery" className="link-gold text-foreground">archive in pictures</Link>.
            </p>
          </div>
        </section>
        <ContributeSection />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
