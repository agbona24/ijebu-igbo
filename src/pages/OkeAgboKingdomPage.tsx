import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Crown, Users } from "lucide-react";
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
const town = TOWNS.find((t) => t.key === "oke-agbo")!;

// ── Data ──────────────────────────────────────────────────────────────────

const galleryImages = [
  { src: "/images/oke-agbo/oba-bejeroku-stephen-adekoya.webp", alt: "HRH Oba Stephen Adekoya, The Bejeroku of Oke-Agbo" },
];

const Baales = [
  "Imoogbo", "Torimoguje", "Etemi", "Oshoko", "Etemi Jarad", "Dandola",
  "Fowoseje", "Iyaniwura", "Talaga Akinbambo", "Erilope", "Idagolu",
  "Tiyanbaki", "Talakila", "Titilodo", "Telubomi", "Bolorunduro", "Owolubo",
  "Liwo", "Abude", "Tiluba", "Umupegba Tijeje", "Eganmoro", "Erikekere",
  "Tisaba", "Basorun", "Oke-Owa Talaga", "Temidire", "Obalufon", "Ogunsegun",
  "Lewuodo", "Imepe", "Adekanbi Adeku", "Tabaoku", "Ajebo", "Talokolatan",
  "Ayegbami", "Korede Eseke", "Tamitami", "Temidire Adeku", "Odo Oshun",
  "Apata", "Tilemomu", "Etikeji Daso", "Akitiji Tatewo", "Olorunsogo", "Tilapeni",
];

// ── Page ───────────────────────────────────────────────────────────────────

export default function OkeAgboKingdomPage() {
  const [BaalesOpen, setBaalesOpen] = useState(false);
  const { index, direction, open, close, prev, next } = useLightbox(galleryImages);

  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo path="/towns/oke-agbo" />

      <PageHero
        eyebrow={`Town ${town.numeral} · ${town.institution}`}
        title={town.name}
        crumbs={[{ label: "Seven Towns", to: "/explore/towns" }, { label: town.name }]}
        intro={<p>Home of the Bejeroku, one of the five founding quarters of Ijebu-Igbo.</p>}
        image={{ src: town.image, alt: town.imageAlt, position: town.imagePosition, crop: town.imageCrop }}
      >
        <TownHeroLinks town={town} />
      </PageHero>

      {/* Royal Portrait */}
      <section className="bg-surface py-8 sm:py-10">
        <div className="container-main">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, ease }} className="mx-auto flex max-w-xl items-center gap-5 text-left sm:gap-8">
            <div className="relative w-28 shrink-0 rounded-2xl overflow-hidden shadow-xl border-4 border-white aspect-[3/4] sm:w-36">
              <ZoomableImage src={galleryImages[0].src} alt={galleryImages[0].alt} onClick={() => open(0)} />
            </div>
            <div>
              <h3 className="font-display font-black text-foreground text-lg leading-tight">
                His Royal Highness Oba Stephen Adekoya
              </h3>
              <p className="text-gold-ink font-semibold text-sm mt-1">The Bejeroku of Oke-Agbo, Ijebu Igbo</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section className="section-padding bg-background">
        <div className="container-main max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}>
            <h2 className="label-accent mb-2">About</h2>
            <h3 className="heading-section mb-6">About Oke-Agbo</h3>
          </motion.div>

          <div className="grid grid-cols-2 gap-3 mb-6 sm:gap-4 sm:mb-8 max-w-md">
            {[
              { icon: Crown, label: "Ruler", value: "Bejeroku" },
              { icon: Users, label: "Baales", value: `${Baales.length} Baales` },
            ].map(({ icon: Icon, label, value }, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, ease }}
                className="bg-primary/5 border border-primary/15 rounded-2xl p-3 text-center sm:p-4">
                <Icon size={20} className="text-accent mx-auto mb-2" />
                <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-1">{label}</p>
                <p className="font-bold text-foreground text-sm">{value}</p>
              </motion.div>
            ))}
          </div>

          <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, ease }} className="text-muted-foreground leading-relaxed mb-8">
            Oke-Agbo is one of the five quarters of Ijebu-Igbo, governed under the title Bejeroku, currently held by His Royal Highness Oba Stephen Adekoya. As with the other quarters, Oke-Agbo is home to a network of Baales who administer its constituent villages under the Bejeroku.
          </motion.p>

          {/* Baales */}
          <div className="rounded-2xl border border-border overflow-hidden">
            <button onClick={() => setBaalesOpen(v => !v)}
              className="w-full flex items-center justify-between px-5 py-4 bg-royal hover:brightness-110 transition-all text-left">
              <div>
                <h4 className="font-display font-black text-accent text-base sm:text-lg">Baales under Bejeroku</h4>
                <p className="text-white/60 text-xs mt-0.5">{Baales.length} villages and communities</p>
              </div>
              <ChevronDown size={20} className={`text-accent shrink-0 transition-transform duration-300 ${BaalesOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence initial={false}>
              {BaalesOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease }} className="overflow-hidden">
                  <div className="p-5 bg-muted/30 grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {Baales.map((b, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-foreground/80 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent/60 shrink-0" />{b}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, ease }}
            className="mt-8 bg-accent/10 border border-accent/30 rounded-2xl p-5 text-center">
            <p className="text-sm text-foreground/80 leading-relaxed">
              We're still gathering history, chiefs and heritage places for Oke-Agbo. If you have content to share, reach out via the Contact page.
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
