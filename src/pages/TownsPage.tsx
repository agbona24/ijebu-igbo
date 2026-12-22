import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import PageHero from "@/components/site/PageHero";
import SevenTowns from "@/components/home/SevenTowns";
import ContributeSection from "@/components/home/ContributeSection";
import { Reveal } from "@/components/site/primitives";
import { SATELLITE_TOWNS, TOWNS } from "@/data/towns";
import seo from "@/config/seo.json";

const JSONLD = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "The seven towns of Ijebu-Igbo",
  itemListElement: TOWNS.map((t, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: t.name,
    url: `${seo.siteUrl}${t.slug}`,
  })),
};

export default function TownsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo path="/explore/towns" image="/images/oke-sopen/royal-archway-oba-sopenlukale.webp" jsonLd={JSONLD} />
      <main id="main">
        <PageHero
          eyebrow="The Seven Towns"
          title={<>Seven towns, <span className="italic text-gold-light">one kingdom</span></>}
          crumbs={[{ label: "Seven Towns" }]}
          intro="Oke-Sopen, Ojowo, Atikori, Oke-Agbo and Japara grew from the five hunting camps of the founders. Imope-Ijebu and Aparaki have since been raised to Obaship. Together they form the Orimolusi Kingdom."
          image={{
            src: "/images/oke-sopen/royal-archway-oba-sopenlukale.webp",
            alt: "The royal archway of the Sopenlukale in Oke-Sopen",
            position: "50% 50%",
            caption: "The royal archway, Oke-Sopen",
          }}
        />

        <SevenTowns showHeader={false} />

        <section aria-labelledby="satellite-title" className="section-padding bg-surface">
          <div className="container-main grid gap-3 sm:gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="label-accent">Beyond the seven</p>
              <h2 id="satellite-title" className="heading-section">Towns under Olori-Ilu</h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <p className="text-lead">
                Three more towns — {SATELLITE_TOWNS.join(", ").replace(/, ([^,]*)$/, " and $1")} — remain under Olori-Ilu
                (sub-chieftaincy heads) today, two of them with an Oba-designate awaiting coronation.
              </p>
              <ul className="mt-5 grid grid-cols-1 border-t sm:mt-8 border-foreground/15 sm:grid-cols-3">
                {SATELLITE_TOWNS.map((t) => (
                  <li key={t} className="border-b border-foreground/15 py-3 font-display text-xl sm:py-5 sm:text-2xl text-foreground sm:border-b-0 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <ContributeSection />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
