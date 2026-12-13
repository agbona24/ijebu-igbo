import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import Story from "@/components/Story";
import RulingHierarchy from "@/components/RulingHierarchy";
import PageHero from "@/components/site/PageHero";
import { TownCard } from "@/components/home/SevenTowns";
import { Reveal, SectionHeader } from "@/components/site/primitives";
import { ERAS } from "@/data/timeline";
import { TOWNS } from "@/data/towns";

export default function HeritagePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo path="/royal/institutions" image="/images/ijebu-traditional-council-chart.webp" />
      <main id="main">
        <PageHero
          eyebrow="Our Heritage"
          title={<>The roots of <span className="italic text-gold-light">a kingdom</span></>}
          crumbs={[{ label: "Our Heritage" }]}
          intro="The history, the ruling hierarchy and the living culture of Ijebu-Igbo — one Orimolusi, seven Town Obas and the Baales of their villages."
          image={{
            src: "/images/hero/aafin-orimolusi-palace-960.webp",
            alt: "The gate of Aafin Orimolusi, the palace of the Orimolusi of Ijebu-Igbo",
            position: "55% 50%",
            caption: "Aafin Orimolusi, the palace",
          }}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <a href="#hierarchy" className="btn-primary">The ruling hierarchy <ArrowRight size={15} aria-hidden /></a>
            <Link to="/heritage/timeline" className="link-gold self-start py-2 text-ivory hover:text-gold-light sm:self-auto">The historical journey</Link>
          </div>
        </PageHero>

        <div id="hierarchy" className="scroll-mt-20">
          <RulingHierarchy />
        </div>

        {/* Town profiles */}
        <section aria-labelledby="town-profiles" className="section-padding bg-card">
          <div className="container-main">
            <SectionHeader
              eyebrow="Town Profiles"
              title={<span id="town-profiles">Explore each town</span>}
              intro="History, chiefs, oriki, anthems, calendars and past rulers — as each town has recorded them."
              action={{ to: "/explore/towns", label: "The seven towns" }}
            />
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {TOWNS.map((t, i) => (
                <Reveal key={t.key} delay={(i % 3) * 0.06}>
                  <TownCard town={t} aspect="aspect-[4/3]" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <Story />

        {/* Timeline pointer */}
        <section aria-labelledby="journey" className="grain relative bg-royal text-ivory">
          <div className="container-main relative z-10 section-padding">
            <SectionHeader
              dark
              eyebrow="The Historical Journey"
              title={<span id="journey">Five chapters of history</span>}
              intro="From the founding at Oke-Tako to the restoration of the Orimolusi throne in 2022."
              action={{ to: "/heritage/timeline", label: "Explore the full timeline" }}
            />
            <ol className="grid grid-cols-2 border-t border-white/10 sm:grid-cols-3 lg:grid-cols-5">
              {ERAS.map((era, i) => (
                <li key={era.name} className="border-b border-white/10 py-6 pr-4 lg:border-b-0">
                  <Link to={`/heritage/timeline#${era.name.toLowerCase().replace(/\s+/g, "-")}`} className="group block">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light">Chapter {["I", "II", "III", "IV", "V"][i]}</span>
                    <span className="mt-2 block font-display text-2xl text-ivory group-hover:text-gold-light">{era.name}</span>
                    <span className="mt-1 block text-sm text-white/55 tabular-nums">{era.span}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
