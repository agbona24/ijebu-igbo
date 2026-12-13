import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import About from "@/components/About";
import PageHero from "@/components/site/PageHero";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo path="/about" />

      <main id="main">
      <PageHero
        eyebrow="About the Archive"
        title={<>Who we are <span className="italic text-gold-light">&amp; why</span></>}
        crumbs={[{ label: "About" }]}
        intro="Who we are, what we stand for, and the towns and people this archive exists to remember."
      />

      <About />
      </main>
      <Footer />
    </div>
  );
}
