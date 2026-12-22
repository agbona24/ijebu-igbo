import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import PageHero from "@/components/site/PageHero";
import OrimolusiFeature from "@/components/home/OrimolusiFeature";
import { ObaCard } from "@/components/home/SevenObas";
import { Img, Reveal, SectionHeader } from "@/components/site/primitives";
import { TOWN_OBAS } from "@/data/towns";
import seo from "@/config/seo.json";

const JSONLD = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "The Obas of Ijebu-Igbo",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "The Orimolusi of Ijebu-Igbo", url: `${seo.siteUrl}/heritage/orimolusi/jaiyeoba-adebajo` },
    ...TOWN_OBAS.map((o, i) => ({
      "@type": "ListItem",
      position: i + 2,
      name: `The ${o.title} of ${o.town.name}`,
      url: `${seo.siteUrl}/obas/${o.slug}`,
    })),
  ],
};

export default function ObasPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo path="/royal/obas" image="/images/ijebu-igbo-council-of-obas.webp" jsonLd={JSONLD} />
      <main id="main">
        <PageHero
          eyebrow="The Obas"
          title={<>The royal institutions <span className="italic text-gold-light">of Ijebu-Igbo</span></>}
          crumbs={[{ label: "The Obas" }]}
          intro="One paramount Orimolusi — His Royal Majesty — and seven Town Obas, each styled His Royal Highness, governing their towns, chiefs and Baales."
        />

        <OrimolusiFeature />

        <section aria-labelledby="town-obas" className="section-padding bg-background">
          <div className="container-main">
            <SectionHeader
              eyebrow="The Council of Obas"
              title={<span id="town-obas">The seven Town Obas</span>}
              intro="Profiles are built from the records each town has shared. Where a biography is not yet documented, we say so — and invite those who know to help complete it."
              action={{ to: "/royal/institutions", label: "The full ruling hierarchy" }}
            />
            <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-8 sm:gap-y-16 lg:grid-cols-4">
              {TOWN_OBAS.map((oba, i) => (
                <Reveal key={oba.slug} delay={(i % 4) * 0.07}>
                  <ObaCard oba={oba} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="council-record" className="section-padding bg-surface">
          <div className="container-main grid items-center gap-8 sm:gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <figure className="mx-auto max-w-sm bg-card p-3 shadow-ceramic">
                <Img src="/images/ijebu-igbo-council-of-obas.webp" alt="Portraits of the Ijebu-Igbo Council of Obas, with the Orimolusi at the centre" />
                <figcaption className="px-1 pt-3 text-xs text-muted-foreground">The Ijebu-Igbo Council of Obas</figcaption>
              </figure>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <p className="label-accent">A note on styles</p>
              <h2 id="council-record" className="heading-section">His Royal Majesty, His Royal Highness</h2>
              <p className="text-lead mt-3 sm:mt-6">
                Every Town Oba is styled His Royal Highness (HRH). The honorific His Royal Majesty (HRM) is reserved
                exclusively for the Orimolusi and the Awujale of Ijebu-Ode.
              </p>
              <Link to="/library/seven-town-obas-of-ijebu-igbo" className="link-gold mt-5 sm:mt-8 text-foreground">
                Read: The seven Town Obas <ArrowRight size={14} aria-hidden />
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
