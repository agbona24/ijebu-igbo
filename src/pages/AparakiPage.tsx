import { motion } from "framer-motion";
import { Crown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import PageHero from "@/components/site/PageHero";
import TownHeroLinks from "@/components/site/TownHeroLinks";
import { TOWNS } from "@/data/towns";
import Footer from "@/components/Footer";
import TownLandmarks from "@/components/site/TownLandmarks";
import FloatingContact from "@/components/FloatingContact";
import BackToTop from "@/components/BackToTop";
import Lightbox, { useLightbox, ZoomableImage } from "@/components/Lightbox";

const ease = [0.16, 1, 0.3, 1] as const;
const town = TOWNS.find((t) => t.key === "aparaki")!;

const galleryImages = [
  { src: "/images/aparaki/oba-alaparaki-julius-benedict-ogunfowora.webp", alt: "HRH Oba Prof. Julius Adeniyi Benedict-Ogunfowora, Rudewoluakannisuru I — The Alaparaki of Aparaki" },
];

export default function AparakiPage() {
  const { index, direction, open, close, prev, next } = useLightbox(galleryImages);

  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo path="/towns/aparaki" />

      <PageHero
        eyebrow={`Town ${town.numeral} · ${town.institution}`}
        title={town.name}
        crumbs={[{ label: "Seven Towns", to: "/explore/towns" }, { label: town.name }]}
        intro={<p>Home of the Alaparaki, one of the towns under the Orimolusi of Ijebu-Igbo.</p>}
        image={{ src: town.image, alt: town.imageAlt, position: town.imagePosition, crop: town.imageCrop }}
      >
        <TownHeroLinks town={town} />
      </PageHero>

      {/* Royal Portrait */}
      <section className="bg-surface py-8 sm:py-10">
        <div className="container-main">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, ease }} className="mx-auto flex max-w-xl items-center gap-5 text-left sm:gap-8">
            <div className="relative w-28 shrink-0 rounded-2xl overflow-hidden shadow-xl border-4 border-white aspect-square sm:w-36">
              <ZoomableImage src={galleryImages[0].src} alt={galleryImages[0].alt} onClick={() => open(0)} />
            </div>
            <div>
              <h3 className="font-display font-black text-foreground text-lg leading-tight">
                His Royal Highness Oba Prof. Julius Adeniyi Benedict-Ogunfowora
              </h3>
              <p className="text-gold-ink font-semibold text-sm mt-1">Rudewoluakannisuru I — The Alaparaki of Aparaki</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section className="section-padding bg-background">
        <div className="container-main max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}>
            <h2 className="label-accent mb-2">About</h2>
            <h3 className="heading-section mb-6">About Aparaki</h3>
          </motion.div>

          <div className="grid grid-cols-2 gap-3 mb-6 sm:gap-4 sm:mb-8 max-w-md">
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, ease }}
              className="bg-primary/5 border border-primary/15 rounded-2xl p-3 text-center sm:p-4">
              <Crown size={20} className="text-accent mx-auto mb-2" />
              <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-1">Ruler</p>
              <p className="font-bold text-foreground text-sm">Alaparaki</p>
            </motion.div>
          </div>

          <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, ease }} className="text-muted-foreground leading-relaxed mb-8">
            Aparaki is one of the towns under the traditional authority of the Orimolusi of Ijebu-Igbo. It was formerly led by an Olori-Ilu before being elevated to Obaship, now held by His Royal Highness Oba Prof. Julius Adeniyi Benedict-Ogunfowora, Rudewoluakannisuru I, the Alaparaki of Aparaki.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, ease }}
            className="bg-accent/10 border border-accent/30 rounded-2xl p-5 text-center">
            <p className="text-sm text-foreground/80 leading-relaxed">
              We're still gathering history, chiefs and heritage places for Aparaki. If you have content to share, reach out via the Contact page.
            </p>
          </motion.div>
        </div>
      </section>

      <Lightbox images={galleryImages} index={index} direction={direction} onClose={close} onPrev={prev} onNext={next} />

      <TownLandmarks town={town} />
      <Footer />
      <FloatingContact />
      <BackToTop />
    </div>
  );
}
