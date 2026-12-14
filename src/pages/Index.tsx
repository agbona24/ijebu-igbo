import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import CinematicHero from "@/components/cinematic/CinematicHero";
import { lazy, Suspense } from "react";
import { faqs } from "@/components/FAQ";

const HomeSections = lazy(() => import("@/components/cinematic/HomeSections"));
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
    target: `${seo.siteUrl}/library?q={search_term_string}`,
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
        {/* The story, then the archive */}
        <CinematicHero />
        <Suspense fallback={<div className="h-screen bg-background" aria-busy="true" />}>
          <HomeSections />
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default Index;
