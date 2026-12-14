import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import Hero from "@/components/Hero";
import ExplorePortal from "@/components/home/ExplorePortal";
import CultureFestivals from "@/components/home/CultureFestivals";
import PeopleSection from "@/components/home/PeopleSection";
import KingdomIntro from "@/components/home/KingdomIntro";
import TownsJourney from "@/components/home/TownsJourney";
import OrimolusiFeature from "@/components/home/OrimolusiFeature";
import SevenObas from "@/components/home/SevenObas";
import HistoryJourney from "@/components/home/HistoryJourney";
import ArchiveTeaser from "@/components/home/ArchiveTeaser";
import LibraryTeaser from "@/components/home/LibraryTeaser";
import ContributeSection from "@/components/home/ContributeSection";
import FAQ, { faqs } from "@/components/FAQ";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import seo from "@/config/seo.json";

const SITE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Ijebu-Igbo Heritage",
  alternateName: "Ijebu-Igbo Heritage Archive",
  url: seo.siteUrl,
  description:
    "A living archive of Ijebu-Igbo, a Yoruba kingdom of seven towns in Ijebu-North, Ogun State, Nigeria — its Orimolusi, its Town Obas, its history and its heritage.",
  potentialAction: {
    "@type": "SearchAction",
    target: `${seo.siteUrl}/blog?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
  about: {
    "@type": "Place",
    name: "Ijebu-Igbo",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ijebu-Igbo",
      addressRegion: "Ogun State",
      addressCountry: "NG",
    },
  },
};

const HOME_FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.slice(0, 3).map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer.join(" ") },
  })),
};

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo path="/" image="/images/hero/heritage-banner-1200.webp" jsonLd={[SITE_JSONLD, HOME_FAQ_JSONLD]} />
      <main id="main">
        <Hero />
        <KingdomIntro />
        <TownsJourney />
        <OrimolusiFeature />
        <SevenObas />
        <CultureFestivals />
        <HistoryJourney />
        <PeopleSection />
        <ArchiveTeaser />
        <LibraryTeaser />
        <ContributeSection />
        <ExplorePortal />
        <FAQ limit={3} />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default Index;
