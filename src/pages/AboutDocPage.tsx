import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import PageHero from "@/components/site/PageHero";
import ContributeSection from "@/components/home/ContributeSection";
import { Reveal } from "@/components/site/primitives";
import { findPage, SECTIONS } from "@/lib/sitemap";

type Doc = { lead: string; parts: { title: string; body: string[] }[] };

const DOCS: Record<string, Doc> = {
  "/about/mission": {
    lead: "To build a digital encyclopedia, cultural archive and discovery platform for everything Ijebu-Igbo: its royalty, towns, people, heroes, culture, food, festivals and places, past, present and future.",
    parts: [
      {
        title: "Who it is for",
        body: [
          "Indigenes, at home and abroad, who want to know where they come from and to see their families, towns and achievements recorded with care.",
          "Visitors and researchers, who need reliable information with sources, dates and permanent addresses they can cite.",
          "Future generations, for whom today's photographs, oral histories and records will be the history of Ijebu-Igbo.",
        ],
      },
      {
        title: "Six pillars",
        body: [
          "Our Heritage: history, origins, culture, festivals, food and customs.",
          "Our People: heroes, leaders, scholars, professionals, artists and achievers.",
          "Our Royalty: the Orimolusi, the seven Town Obas, the chiefs and Baales.",
          "Our Towns: the seven towns, their quarters, landmarks and institutions.",
          "Our Lifestyle: markets, food, business, places to stay and things to do.",
          "Our Future: development, education, investment and the next generation.",
        ],
      },
      {
        title: "The principle",
        body: [
          "Nobody who has contributed meaningfully to the town's history, identity, development or future should be overlooked. The record grows with the community, and every entry is reviewed before it is published.",
        ],
      },
    ],
  },
  "/about/editorial-policy": {
    lead: "Every record on this platform should be something a reader can trust and check. These are the rules the archive follows.",
    parts: [
      {
        title: "No invented facts",
        body: [
          "Names, titles, dates and events are published only when a source supports them. Where the record is incomplete, the page says so and invites contributions rather than filling the gap.",
        ],
      },
      {
        title: "Sources",
        body: [
          "Profiles and articles list where their information comes from: palace and town records, published works, documents, photographs and named oral sources. Oral history is identified as oral history.",
        ],
      },
      {
        title: "Review before publication",
        body: [
          "Contributions are read and checked before they appear. Where accounts differ, the archive records the difference rather than choosing silently.",
        ],
      },
      {
        title: "Living people",
        body: [
          "Profiles of living people are factual and non-partisan, and family records are published only with consent. Political records describe offices held and public service, not opinions.",
        ],
      },
      {
        title: "Photographs",
        body: [
          "Authentic photographs are used wherever they exist, credited where the owner is known. Royal portraits are never replaced with generated images.",
        ],
      },
      {
        title: "Corrections",
        body: [
          "Anyone can ask for a correction. Send the page, what should change and, where possible, a source, and the record will be reviewed.",
        ],
      },
    ],
  },
};

export default function AboutDocPage({ path }: { path: "/about/mission" | "/about/editorial-policy" }) {
  const page = findPage(path)!;
  const doc = DOCS[path];
  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo path={path} />
      <main id="main">
        <PageHero
          eyebrow={page.section.title}
          title={page.title}
          intro={doc.lead}
          crumbs={[{ label: page.section.title, to: page.section.path }, { label: page.title }]}
          backdrop={page.section.image}
        />
        <section className="section-padding bg-background">
          <div className="container-main max-w-4xl">
            {doc.parts.map((part, i) => (
              <Reveal key={part.title} className="grid gap-4 border-t border-foreground/15 py-10 md:grid-cols-12 md:gap-10">
                <h2 className="font-display text-[1.6rem] font-semibold leading-tight text-foreground md:col-span-4">
                  <span className="mb-2 block text-[10px] font-semibold tracking-[0.24em] text-gold-ink">{String(i + 1).padStart(2, "0")}</span>
                  {part.title}
                </h2>
                <div className="space-y-4 md:col-span-8">
                  {part.body.map((b) => (
                    <p key={b} className="text-body">{b}</p>
                  ))}
                </div>
              </Reveal>
            ))}
            {path === "/about/mission" && (
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {SECTIONS.filter((s) => s.pillar).map((s) => (
                  <li key={s.key}>
                    <Link to={s.path} className="group flex items-center justify-between border border-border bg-card px-5 py-4 hover:border-[hsl(var(--gold)/0.6)]">
                      <span>
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-ink">{s.pillar}</span>
                        <span className="font-display text-lg text-foreground group-hover:text-gold-ink">{s.title}</span>
                      </span>
                      <ArrowRight size={16} className="text-gold-ink" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {path === "/about/editorial-policy" && (
              <Link to="/contact?topic=contribution&type=corrections" className="btn-dark mt-6 inline-flex">
                Suggest a correction
              </Link>
            )}
          </div>
        </section>
        <ContributeSection compact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
