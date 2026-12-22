import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Crown, MapPin, Target, Users, Sprout, HandHeart, Music, ScrollText, Hammer } from "lucide-react";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import PageHero from "@/components/site/PageHero";
import TownHeroLinks from "@/components/site/TownHeroLinks";
import { TOWNS } from "@/data/towns";
import Footer from "@/components/Footer";
import ReadMore from "@/components/site/ReadMore";
import TownLandmarks from "@/components/site/TownLandmarks";
import FloatingContact from "@/components/FloatingContact";
import BackToTop from "@/components/BackToTop";
import Lightbox, { useLightbox, ZoomableImage } from "@/components/Lightbox";
import { JAPARA_PALACE_CHIEFS as palaceChiefs, JAPARA_PROFILES as notableProfiles } from "@/data/profiles";

const ease = [0.16, 1, 0.3, 1] as const;
const town = TOWNS.find((t) => t.key === "japara")!;

// ── Data ──────────────────────────────────────────────────────────────────

const history = [
  "Japara is one of the five principal wards in Ijebu-Igbo Township. Japara shares its boundary in the North with Oru and Ibadan, in the South and West with Oke-Sopen, while in the East by Ojowo.",
  "History has it that Abijaparako was among those who followed Ogunelegi from Ijebu-Ode to Ijebu-Igbo on a hunting expedition. Ogunelegi Larinde, Ogundipe (Abijaparako) and Laporu were said to be brothers of the same mother from Ife-Owodaiye. The three of them, on arrival at Ijebu-Ode, sojourned there for some time before continuing their hunting expedition to the Northern part of Ijebu. Ogunelegi, Ogundipe and others en route continued their journey to Ododoroye, crossing River Ololo, before Abijaparako settled the land — meaning the present site of Japara is not the original location where Abijaparako first settled. He married Mode, who bore him three children (in order of seniority): Lawusi (1st), Owogbegi (2nd) and Kileyo (3rd). The names \"Japara\" and \"Abijaparako\" were coined from the Jampara trees.",
  "The relocation of the family to the present site was prompted by frequent attacks suffered by Ojowo settlers from Egba warriors, leaving them with heavy casualties. Abijaparako had a formidable local army of brave hunters that could face the battle, and each time his team intervened in the Egba/Ojowo clashes, they subdued and conquered the Egbas. The Ojowo Elders then conceded part of their land to Abijaparako for close proximity and timely intervention — and with a fee simple paid on the land, the warriors never returned to disturb their peace again.",
  "It was during the fierce battle with the Egbas that all Owogbegi children left Japara to settle at other parts of Ijebu-Igbo; the area where they lived before relocating is still known as \"Itun Magbon.\" History also records that Prince Adetoye Otufowole, son of Oba Onijasi of Ijebu-Ode, was persuaded by his sister Madam Gbetun (married to Lawusi) to settle in Japara. His in-law granted him a separate domain — \"ODO\" — at traditional price, and the Prince, a reputable shea-butter merchant, settled at what is today Odo-Kotolori (ODO: domain, KOTO: pit reservoir, LORI: owner of shea butter). He lived long and was buried at Odokotolori, at a site called Ojosi.",
  "The Prince's descendants were later forced out of the \"ODO\" to the present site of New Japara due to inter-tribal wars and the slave trade in 1910. Since then, four major families have lived together peacefully in Japara: Lawusi, Owogbegi, Kileyo and Odokotolori.",
];

const structure = [
  "The Japara Community was, from early history, divided into two for administrative convenience — Aleke Japara and Isale Japara — re-designated Lawusi Quarter and Kileyo Quarter by the Western Region Government in 1957. Lawusi Quarter comprises the Lawusi and Odokotolori families, while Kileyo Quarter comprises the Kileyo and Owogbegi families.",
  "Rulership or chieftaincy rotates between the families living in a quarter, as there is no hereditary ruling family in Japara — or anywhere in Ijebu-Igbo — except that of the Orimolusi. This is what obtains in the other four wards (Oke-Sopen, Ojowo, Atikori and Oke-Agbo) as contained in the Chiefs' Declaration of 1957.",
  "The Head of Japara was originally known as Baale, later upgraded to Olorilu, and has now metamorphosed to Oba/Alade — but the title remains Abijaparako. As with the other wards, Japara is governed in stages by Pampas, Osugbos, Oloritans, Baales, Traditional Otunbas (Sigboro and Odokotolori), the Abijaparako In-Council, and the Abijaparako.",
  "To enhance grass-root administration, the two Quarters — Lawusi (Lawusi and Odokotolori families) and Kileyo (Owogbegi and Kileyo families) — are further divided into twenty (20) Ituns, each headed by an Oloritun.",
];

const ituns = [
  "Itun Lawusi I", "Itun Lawusi II", "Itun Owogbegi", "Itun Kileyo I", "Itun Kileyo II",
  "Itun Aarin Kileyo", "Itun Magbon", "Itun Moborode", "Itun Odokoto 1", "Itun Odokoto 2",
  "Itun Olorunsogo", "Itun Oke Aje", "Itun Akorede", "Itun Surulere", "Itun Temidire",
  "Itun Isokan", "Itun Alaafia Tayo", "Itun Araromi", "Itun Ayegbami", "Itun Ayeloja",
];

const pastRulers = [
  { no: 1, title: "Chief", name: "Otesile", note: "Lawusi Family, Lawusi Quarters", years: "1909" },
  { no: 2, title: "Chief", name: "E. O. Oduyemi", note: "Kileyo Quarters — brought Christianity to Japara via St. Luke's (Ang) Church", years: "1929" },
  { no: 3, title: "Chief", name: "A. Onateluwo", note: "Lawusi Quarters", years: "1954" },
  { no: 4, title: "Chief", name: "M. K. Odujobi", note: "Kileyo Quarters — crowned Oba on 15 February 1997 by the Awujale, His Royal Majesty Oba (Dr.) Sikiru Kayode Adetona (Ogbagba II)", years: "1983 – Aug. 2003" },
  { no: 5, title: "HRH Oba", name: "Aderemi Adewale Ogunye", note: "Ilufemiloye, Kotolori-Ojuule I — installed after the stool remained vacant from 2003; celebrating his 10th coronation anniversary", years: "Present", current: true },
];

const oriki = [
  "A K'obi b'ose,",
  "A k'orogbo bo ojugun,",
  "Akilele Ak'orogbo Oyo dele,",
  "olobi woroko eba ona,",
  "Eyi to saanu eni a wo seru eni,",
  "Eyi ti ko saanu eni a wo si eba oko.",
  "Eranko a fi je.",
  "Oluwa Tapa, oluwa Ibariba,",
  "Oluwa eru ekunle bebere lojo ebi.",
];



const currentChiefs = [
  { name: "Engr. Prof. Ayodele Francis Ogunye", title: "Baba Oba of Japara" },
  { name: "Chief Mrs. Bilola Solaja", title: "Yeye Oba of Japara" },
  { name: "Chief Engr. Bayo Dayo", title: "Akogun of Japara" },
  { name: "Chief Amos A. Ogunye", title: "Otunba Mejekobaje of Japara" },
  { name: "Otunba Dr. Babatunde Babatomiwa Rowaiye", title: "Otunba Odosigboro Japara & Mayegun of Ijebu-Igbo" },
  { name: "Otunba Adedotun Olukorede Fasanya", title: "Otunba Odokotolori" },
  { name: "Aare Olayinka Oni Olanrewaju", title: "Asiwaju of Japara" },
  { name: "Chief Ademola Adewunmi Dayo", title: "Otori Omoba Japara" },
];

const oloriEbis = [
  { name: "Chief Engr. Samuel Adebayo Dayo", title: "Olori Ebi Lawusi" },
  { name: "Chief Olusola Rowaiye", title: "Olori Ebi Owogbegi" },
  { name: "Chief Tokunbo Adeleke Talabi", title: "Olori Ebi Kileyo" },
  { name: "Otunba Adedotun Olukorede Fasanya", title: "Olori Ebi Odokotolori" },
];

const galleries = [
  { src: "/images/japara/japara-immediate-past-obas.webp", caption: "Immediate Past Obas of Japara — Oba Moses Kolawole Odujobi, Chief Emmanuel Oduyemi (Baale of Japara), Chief Albert Onateluwo (Olori Ilu of Japara)" },
  { src: "/images/japara/japara-current-baales-oloriwuns.webp", caption: "Current Baales and Oloritun of Japara" },
  { src: "/images/japara/japara-current-pampa-osugbos.webp", caption: "Current Pampa (Lawusi, Owogbegi, Kileyo, Odokotolori) and Osugbos of Japara" },
];

const pastBaales = [
  { name: "Chief Adebanjo Adekoya Adepitan", title: "Baale Ganrigan" },
  { name: "Chief Keyinde Ogunfowoke", title: "Baale Awoyaya" },
  { name: "Chief Sunday Obisanya", title: "Baale Lorin" },
  { name: "Chief Olusayo Onabanjo", title: "Baale Ajebandele Ogunye" },
  { name: "Chief Onikolu Akanni", title: "Baale Ajebo Opebi" },
  { name: "Chief Shina Sabiu", title: "Baale Agbede" },
  { name: "Chief Adebayo Adelagun", title: "Baale Araromi Kukoyi" },
  { name: "Chief Tajudeen Nosiru", title: "Baale Ajepodomati" },
  { name: "Chief Taju Saibu", title: "Baale Eruobodo" },
  { name: "Chief John Adekoya", title: "Baale Poroporo" },
  { name: "Chief Keji Bilesanmi", title: "Baale Okoniyan Mosimi" },
  { name: "Chief Sali Musari", title: "Baale Agbalasan" },
  { name: "Chief Noshiru Buraimo", title: "Baale Ologun" },
  { name: "Chief Korede Badejo", title: "Baale Ologun Olabanjo" },
  { name: "Chief Alphonso Seidu", title: "Baale Abajeri" },
  { name: "Chief Sunday Ajayi", title: "Baale Isamo" },
  { name: "Chief Jacob Odushina", title: "Baale Iseru" },
  { name: "Chief Jokotola Talabi", title: "Baale Idioparun" },
  { name: "Chief Amusa Badewa", title: "Baale Araromi Badewa" },
  { name: "Chief Adekafaru", title: "Baale Oposiga" },
  { name: "Chief Badewa Sekoni", title: "Baale Abarika Sekoni" },
  { name: "Chief Wahab Hassan", title: "Baale Okoliwo" },
  { name: "Chief Tade Alase", title: "Baale Okoneku" },
  { name: "Chief Makonjuola Okeowo Ogunye", title: "Baale Eyinojugbo" },
];

const projectAchievements = [
  "Renovation of a Classroom Block by Prof. A.F. Ogunye (An Alumnus).",
  "Street Solar Light stands on part of the community streets by Sen. Alhaji Lekan Mustapha.",
  "Rehabilitation of the Community streets but awaiting Asphalt surfacing by Sen. Alhaji Lekan Mustapha.",
  "Rehabilitation of Abijaparako Road with Asphalt surfacing plus Street Solar Light stands at 75% finishing by Hon. Adekoya.",
  "Rehabilitation of Abijaparako Rd. Junction to Agara River by grading Agric Investors.",
  "Upgrading the Old Primary Health Centre by the community while the new one by Hon. Joseph F. Adegbesan.",
  "Renovation of Ajebandele Ogunye Village Primary School by the Abijaparako In-Council.",
  "Construction and Commissioning of a Modern Temipelu Market.",
  "Construction and Commissioning of Japara Police Station by Japara Community.",
  "Building a place of worship — Otunba Samuel Adeoye Fasanya Memorial Anglican Church by the children.",
  "Town Hall built by Sen. Alhaji Lekan Mustapha.",
  "Commissioning a Radio Station — Row Radio by Otunba (Dr.) B. Rowaiye.",
  "Purchase, supply and installation of a Transformer to enhance quality Electricty supply from Abijaparako Rd. Junction to the Palace by Sen. Solomon Olamilekan Adeola (Yayi).",
  "The Palace All Round Lighting by Sen. Solomon O. Adeola (Yayi).",
  "Solar Street Lights: Both Poles & Lights supplied and erected from the Palace to Abijaparako Rd. Junction.",
];

const projectGalleries = [
  "/images/japara/japara-projects-achievements-1.webp",
  "/images/japara/japara-projects-achievements-2.webp",
  "/images/japara/japara-projects-achievements-3.webp",
];


const galleryImages = [
  { src: "/images/japara/oba-abijaparako-aderemi-adewale-ogunye.webp", alt: "His Royal Highness Oba Aderemi Adewale Ogunye (JP) — The Abijaparako of Japara" },
  ...palaceChiefs.map((c) => ({ src: c.photo, alt: `${c.name} — ${c.title}` })),
  ...notableProfiles.map((p) => ({ src: p.photo, alt: `${p.name} — ${p.title}` })),
  { src: galleries[0].src, alt: galleries[0].caption },
  { src: "/images/japara/japara-current-chiefs.webp", alt: "Current Chiefs of Japara" },
  { src: "/images/japara/japara-current-olori-ebis.webp", alt: "Current Olori Ebi of Japara" },
  { src: galleries[1].src, alt: galleries[1].caption },
  { src: galleries[2].src, alt: galleries[2].caption },
  ...projectGalleries.map((src, i) => ({ src, alt: `Japara community projects, page ${i + 1}` })),
];

// ── Sub-components ─────────────────────────────────────────────────────────

function Section({ title, label, children, className = "" }: { title: string; label: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`section-padding ${className}`}>
      <div className="container-main max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}
          className="mb-6 text-left sm:mb-10 sm:text-center">
          <h2 className="label-accent mb-2">{label}</h2>
          <h3 className="heading-section">{title}</h3>
        </motion.div>
        {children}
      </div>
    </section>
  );
}

function BioCard({ photo, name, title, bio, onPhotoClick }: { photo: string; name: string; title: string; bio: string[]; onPhotoClick: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
      <div className="p-4 flex gap-4 sm:p-5 sm:gap-5">
        <div className="w-20 h-20 sm:w-32 sm:h-32 rounded-xl overflow-hidden border-2 border-white shadow-md shrink-0">
          <ZoomableImage src={photo} alt={name} onClick={onPhotoClick} />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-display font-bold text-foreground text-base sm:text-lg leading-tight">{name}</h4>
          <p className="text-gold-ink font-semibold text-sm mt-1">{title}</p>
          <button
            onClick={() => setOpen(v => !v)}
            className="mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold sm:mt-3 sm:min-h-0 text-primary hover:text-accent transition-colors"
          >
            {open ? "Hide full biography" : "Read full biography"}
            <ChevronDown size={14} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
          </button>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease }} className="overflow-hidden">
            <div className="px-5 pb-5 pt-1 space-y-3 text-sm text-muted-foreground leading-relaxed border-t border-border">
              {bio.map((para, i) => (
                <p key={i} className="pt-3 first:pt-3">{para}</p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function PersonCard({ photo, name, title, onPhotoClick }: { photo?: string; name: string; title: string; onPhotoClick?: () => void }) {
  return (
    <div className="text-center">
      {photo && (
        <div className="relative rounded-2xl overflow-hidden shadow-lg border-4 border-white aspect-[3/4] mb-3 max-w-[220px] mx-auto">
          {onPhotoClick ? (
            <ZoomableImage src={photo} alt={name} onClick={onPhotoClick} />
          ) : (
            <img src={photo} alt={name} className="w-full h-full object-cover" />
          )}
        </div>
      )}
      <h4 className="font-display font-bold text-foreground text-sm leading-tight">{name}</h4>
      <p className="text-gold-ink font-semibold text-xs mt-1">{title}</p>
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────

export default function JaparaKingdomPage() {
  const [ituneOpen, setItuneOpen] = useState(false);
  const [baalesOpen, setBaalesOpen] = useState(false);
  const { index, direction, open, close, prev, next } = useLightbox(galleryImages);

  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo path="/towns/japara" />

      <PageHero
        eyebrow={`Town ${town.numeral} · ${town.institution}`}
        title={town.name}
        crumbs={[{ label: "Seven Towns", to: "/explore/towns" }, { label: town.name }]}
        intro={<p>Named for the Jampara trees where Abijaparako first settled — home of the Lawusi, Owogbegi, Kileyo and Odokotolori families.</p>}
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
                His Royal Highness Oba Aderemi Adewale Ogunye (JP)
              </h3>
              <p className="text-gold-ink font-semibold text-sm mt-1">Ilufemiloye (Kotolori-Ojuule I) — The Abijaparako of Japara, Ijebu Igbo</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section className="section-padding bg-background">
        <div className="container-main max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}>
            <h2 className="label-accent mb-2">About</h2>
            <h3 className="heading-section mb-6">About Japara</h3>
          </motion.div>

          {/* Quick facts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 sm:gap-4 sm:mb-8">
            {[
              { icon: MapPin, label: "Borders", value: "Oru, Ibadan, Oke-Sopen, Ojowo" },
              { icon: Crown, label: "Ruler", value: "Abijaparako" },
              { icon: Users, label: "Quarters", value: "Lawusi & Kileyo (20 Itun)" },
              { icon: Target, label: "Families", value: "Lawusi, Owogbegi, Kileyo, Odokotolori" },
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

          <ReadMore label="Read the full history">
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            {history.map((para, i) => (
              <motion.p key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06, ease }}>
                {para}
              </motion.p>
            ))}
          </div>
          </ReadMore>
        </div>
      </section>

      {/* Palace Chiefs (portraits) */}
      <section className="section-padding bg-muted/30">
        <div className="container-main max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}
            className="mb-6 text-left sm:mb-10 sm:text-center">
            <h2 className="label-accent mb-2">Leadership</h2>
            <h3 className="heading-section">Palace Chiefs</h3>
          </motion.div>
          <div className="grid grid-cols-2 gap-6 max-w-md mx-auto">
            {palaceChiefs.map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease }}>
                <PersonCard {...c} onPhotoClick={() => open(1 + i)} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Notable Profiles */}
      <section className="section-padding bg-background">
        <div className="container-main max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}
            className="mb-6 text-left sm:mb-10 sm:text-center">
            <h2 className="label-accent mb-2">Leadership</h2>
            <h3 className="heading-section">Notable Profiles</h3>
          </motion.div>
          <div className="space-y-5">
            {notableProfiles.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, ease }}>
                <BioCard {...p} onPhotoClick={() => open(3 + i)} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Traditional Ruling Structure */}
      <section className="section-padding bg-background">
        <div className="container-main max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}
            className="mb-6 text-left sm:mb-10 sm:text-center">
            <h2 className="label-accent mb-2">Governance</h2>
            <h3 className="heading-section">Traditional Ruling Structure</h3>
          </motion.div>
          <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
            {structure.map((para, i) => (
              <motion.p key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06, ease }}>
                {para}
              </motion.p>
            ))}
          </div>

          {/* Ituns */}
          <div className="rounded-2xl border border-border overflow-hidden">
            <button onClick={() => setItuneOpen(v => !v)}
              className="w-full flex items-center justify-between px-5 py-4 bg-royal hover:brightness-110 transition-all text-left">
              <div>
                <h4 className="font-display font-black text-accent text-base sm:text-lg">The 20 Ituns of Japara</h4>
                <p className="text-white/60 text-xs mt-0.5">{ituns.length} Itun, each headed by an Oloritun</p>
              </div>
              <ChevronDown size={20} className={`text-accent shrink-0 transition-transform duration-300 ${ituneOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence initial={false}>
              {ituneOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease }} className="overflow-hidden">
                  <div className="p-5 bg-muted/30 grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {ituns.map((itun, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-foreground/80 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent/60 shrink-0" />{itun}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Schools, Occupation, Religion */}
      <section className="section-padding bg-muted/30">
        <div className="container-main max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}
            className="mb-6 text-left sm:mb-10 sm:text-center">
            <h2 className="label-accent mb-2">Community Life</h2>
            <h3 className="heading-section">Schools, Occupation &amp; Religion</h3>
          </motion.div>
          <div className="grid sm:grid-cols-3 gap-5">
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, ease }} className="bg-card border border-border rounded-2xl p-5">
              <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                <ScrollText size={15} className="text-accent" /> Schools
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Japara is home to St. Luke's (Ang) Primary School, founded by missionaries in 1947, and Japara High School, established by the Ogun State Government in September 1980, alongside several private schools. Professor A. F. Ogunye was the 2nd person from the whole of Ijebu-Igbo to obtain a Ph.D., and the 2nd Professor produced by the town — Engr. Bayo Dayo also became Chairman of the Ogun State Peoples Democratic Party.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08, ease }} className="bg-card border border-border rounded-2xl p-5">
              <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                <Sprout size={15} className="text-accent" /> Occupation
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Majority of Japara people are hardworking farmers, and it is through farming that most parents sent their children to school for a better tomorrow — Professor A. F. Ogunye being a notable product of this. Others engage in commercial businesses.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.16, ease }} className="bg-card border border-border rounded-2xl p-5">
              <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                <HandHeart size={15} className="text-accent" /> Religion
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Christians, Muslims and Traditional worshippers co-exist peacefully in Japara without rancor, observing their festivals without encroaching on one another's interests. Japara people are widely regarded as very hospitable and accommodating to non-indigenes.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Immediate Past Rulers */}
      <section className="section-padding bg-background">
        <div className="container-main max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}
            className="mb-6 text-left sm:mb-10 sm:text-center">
            <h2 className="label-accent mb-2">History</h2>
            <h3 className="heading-section">Immediate Past Rulers</h3>
          </motion.div>
          <div className="space-y-2 mb-10">
            {pastRulers.map((r, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05, ease }}
                className={`flex items-start gap-3 px-3 py-2.5 sm:gap-4 sm:p-4 rounded-xl border transition-all ${r.current ? "bg-accent/10 border-accent/40 shadow-md" : "bg-card border-border"}`}>
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black shrink-0 mt-0.5 ${r.current ? "bg-accent text-white" : "bg-primary/10 text-primary"}`}>
                  {r.no}
                </span>
                <div className="flex-1 min-w-0">
                  <p className={`font-bold text-sm leading-tight ${r.current ? "text-gold-ink" : "text-foreground"}`}>
                    {r.title} {r.name}
                    {r.current && <span className="ml-2 text-xs bg-accent text-white px-2 py-0.5 rounded-full font-semibold">Current</span>}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1 leading-snug">{r.note}</p>
                  <p className="text-xs text-muted-foreground/70 mt-0.5">{r.years}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, ease }} className="rounded-2xl overflow-hidden border border-border shadow-sm mb-8">
            <ZoomableImage src="/images/japara/japara-immediate-past-obas.webp" alt="Immediate Past Obas of Japara" className="w-full" imgClassName="w-full h-auto" onClick={() => open(7)} />
          </motion.div>

          {/* Full list of Past Baales */}
          <div className="rounded-2xl border border-border overflow-hidden">
            <button onClick={() => setBaalesOpen(v => !v)}
              className="w-full flex items-center justify-between px-5 py-4 bg-royal hover:brightness-110 transition-all text-left">
              <div>
                <h4 className="font-display font-black text-accent text-base sm:text-lg">Full List of Past Baales</h4>
                <p className="text-white/60 text-xs mt-0.5">{pastBaales.length} recorded Baales of Japara</p>
              </div>
              <ChevronDown size={20} className={`text-accent shrink-0 transition-transform duration-300 ${baalesOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence initial={false}>
              {baalesOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease }} className="overflow-hidden">
                  <div className="p-5 bg-muted/30 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {pastBaales.map((b, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 bg-background rounded-xl border border-border">
                        <span className="text-xs font-black text-accent/60 w-5 shrink-0 mt-0.5">{i + 1}.</span>
                        <div>
                          <p className="text-sm font-semibold text-foreground leading-tight">{b.name}</p>
                          <p className="text-xs text-gold-ink font-medium mt-0.5">{b.title}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Current Chiefs */}
      <section className="section-padding bg-muted/30">
        <div className="container-main max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}
            className="mb-6 text-left sm:mb-10 sm:text-center">
            <h2 className="label-accent mb-2">Leadership</h2>
            <h3 className="heading-section">Current Chiefs of Japara</h3>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-2xl mx-auto mb-8">
            {currentChiefs.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05, ease }}
                className="flex items-start gap-3 p-3 bg-card rounded-xl border border-border">
                <span className="text-xs font-black text-accent/60 w-5 shrink-0 mt-0.5">{i + 1}.</span>
                <div>
                  <p className="text-sm font-semibold text-foreground leading-tight">{m.name}</p>
                  <p className="text-xs text-gold-ink font-medium mt-0.5">{m.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, ease }} className="rounded-2xl overflow-hidden border border-border shadow-sm max-w-2xl mx-auto">
            <ZoomableImage src="/images/japara/japara-current-chiefs.webp" alt="Current Chiefs of Japara" className="w-full" imgClassName="w-full h-auto" onClick={() => open(8)} />
          </motion.div>
        </div>
      </section>

      {/* Olori Ebis */}
      <section className="section-padding bg-background">
        <div className="container-main max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}
            className="mb-6 text-left sm:mb-10 sm:text-center">
            <h2 className="label-accent mb-2">Family Heads</h2>
            <h3 className="heading-section">Olori Ebi of Japara</h3>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto mb-8">
            {oloriEbis.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06, ease }}
                className="bg-card rounded-xl border border-border p-3 text-center">
                <p className="text-sm font-semibold text-foreground leading-tight">{m.name}</p>
                <p className="text-xs text-gold-ink font-medium mt-1">{m.title}</p>
              </motion.div>
            ))}
          </div>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, ease }} className="rounded-2xl overflow-hidden border border-border shadow-sm max-w-2xl mx-auto">
            <ZoomableImage src="/images/japara/japara-current-olori-ebis.webp" alt="Current Olori Ebi of Japara" className="w-full" imgClassName="w-full h-auto" onClick={() => open(9)} />
          </motion.div>
        </div>
      </section>

      {/* Grass-root galleries */}
      <section className="section-padding bg-muted/30">
        <div className="container-main max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}
            className="mb-6 text-left sm:mb-10 sm:text-center">
            <h2 className="label-accent mb-2">Grass-root Administration</h2>
            <h3 className="heading-section">Pampa, Osugbo &amp; Baales</h3>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-6">
            {galleries.slice(1).map((g, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease }}
                className="bg-card rounded-2xl overflow-hidden border border-border shadow-sm">
                <ZoomableImage src={g.src} alt={g.caption} className="w-full" imgClassName="w-full h-auto" onClick={() => open(10 + i)} />
                <p className="text-xs text-muted-foreground p-3 leading-snug">{g.caption}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Projects */}
      <section className="section-padding bg-background">
        <div className="container-main max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}
            className="mb-6 text-left sm:mb-10 sm:text-center">
            <h2 className="label-accent mb-2">Development</h2>
            <h3 className="heading-section">Community Projects — Last 10 Years</h3>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-2 mb-8">
            {projectAchievements.map((a, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.03, ease }}
                className="flex items-start gap-3 p-3 bg-card rounded-xl border border-border">
                <div className="w-6 h-6 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center shrink-0 mt-0.5">
                  <Hammer size={12} className="text-accent" />
                </div>
                <p className="text-sm text-foreground/80 leading-snug">{a}</p>
              </motion.div>
            ))}
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {projectGalleries.map((src, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease }}
                className="rounded-2xl overflow-hidden border border-border shadow-sm">
                <ZoomableImage src={src} alt={`Japara community projects, page ${i + 1}`} className="w-full" imgClassName="w-full h-auto" onClick={() => open(12 + i)} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Oriki Abijaparako */}
      <section className="section-padding bg-royal">
        <div className="container-main max-w-xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease }}
            className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Music size={22} className="text-accent" />
              <h3 className="font-display font-black text-accent text-2xl sm:text-3xl">Oriki Abijaparako</h3>
              <Music size={22} className="text-accent" />
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.6, ease }} className="bg-white/10 border border-white/20 rounded-2xl p-8 text-center">
            {oriki.map((line, i) => (
              <p key={i} className="text-ivory font-display font-semibold text-lg sm:text-xl leading-relaxed">
                {line}
              </p>
            ))}
          </motion.div>
          <p className="text-ivory/50 text-xs text-center mt-6 max-w-md mx-auto leading-relaxed">
            Source: Iwe Itan Ilu Japara (1960) by Chief Albert Adeyemi Onateluwo, Isaac Ayodele Asebowale, Isaiah Orekoya Onabaki &amp; Adeeko Agun; Coronation Brochure of HRH Alayeluwa Oba Aderemi Adewale Ogunye (2006); Minutes of Abijaparako In-Council Meeting, 30/03/2024.
          </p>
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
