import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import PageHero from "@/components/site/PageHero";
import ContributeSection from "@/components/home/ContributeSection";
import { Reveal, SectionHeader } from "@/components/site/primitives";

const PROCESS = [
  { n: "01", title: "Submit", text: "Send your photograph, document, recording or correction through the contribution form, with as much context as you have." },
  { n: "02", title: "Review", text: "The archive's editors read every submission and may ask follow-up questions about names, dates and provenance." },
  { n: "03", title: "Verify", text: "Where possible, details are checked with the families, palaces, chiefs or documents concerned. Conflicting accounts are noted, not erased." },
  { n: "04", title: "Publish", text: "Approved material joins the public archive with a credit to you — or anonymously, if you prefer." },
];

const GUIDELINES = [
  "Tell us who or what is shown, where, and roughly when — even “about 1960s, Atikori” helps.",
  "Name your source: a family member, a document, a publication or your own memory.",
  "Only share material you have the right to share, and ask before submitting photographs of living people.",
  "For corrections, link the page and quote the sentence that needs to change.",
  "Original documents and prints stay with you — clear photographs or scans are enough.",
];

export default function ContributePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo path="/contribute" />
      <main id="main">
        <PageHero
          eyebrow="Community Heritage"
          title={<>Preserve the story <span className="italic text-gold-light">with us</span></>}
          crumbs={[{ label: "Contribute" }]}
          intro="The history of Ijebu-Igbo lives in family albums, drawers of old papers and the memories of elders. Help us gather it before it is lost."
          backdrop="/images/oba-adeboye-2.webp"
        >
          <Link to="/contact?topic=contribution" className="btn-primary">
            Start a contribution <ArrowRight size={15} aria-hidden />
          </Link>
        </PageHero>

        <ContributeSection variant="list" />

        <section aria-labelledby="process" className="section-padding bg-background">
          <div className="container-main">
            <SectionHeader
              eyebrow="How it works"
              title={<span id="process">From your hands to the public archive</span>}
              intro="Nothing is published without review. That is how the archive stays trustworthy."
            />
            <ol className="grid border-t border-foreground/15 md:grid-cols-2 lg:grid-cols-4">
              {PROCESS.map((p, i) => (
                <Reveal key={p.n} delay={i * 0.07}>
                  <li className="h-full border-b border-foreground/15 py-8 pr-6 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0">
                    <span className="font-display text-5xl italic text-gold-ink">{p.n}</span>
                    <h3 className="mt-4 font-display text-2xl font-semibold text-foreground">{p.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{p.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="guidelines" className="section-padding bg-surface">
          <div className="container-main grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="label-accent">Guidelines</p>
              <h2 id="guidelines" className="heading-section">What makes a record useful</h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <ul className="border-t border-foreground/15">
                {GUIDELINES.map((g, i) => (
                  <li key={i} className="grid grid-cols-[2rem_1fr] gap-3 border-b border-foreground/15 py-5 text-[15px] leading-relaxed text-foreground/80 sm:text-base">
                    <span className="font-display text-lg italic text-gold-ink">{i + 1}.</span>
                    {g}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
                <Link to="/contact?topic=contribution" className="btn-dark">
                  Open the contribution form <ArrowRight size={15} aria-hidden />
                </Link>
                <Link to="/about" className="link-gold self-start py-2 text-foreground sm:self-auto">
                  About this archive
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
