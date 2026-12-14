import { PLACES } from "@/data/places";
import { TOWNS } from "@/data/towns";
/**
 * The Heritage Archive — fallback records used when the Sanity CMS is not
 * configured. Every item is an existing photograph or film on this site; the
 * captions describe what is shown, using names recorded elsewhere in the archive.
 */

export const GALLERY_CATEGORIES = [
  "Royal ceremonies",
  "Cultural festivals",
  "Traditional institutions",
  "Historical landmarks",
  "Community events",
  "Royal personalities",
  "Historical photographs",
  "Town places",
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number] | "Archive";

export interface GalleryItem {
  src: string;
  alt: string;
  caption?: string;
  category: GalleryCategory;
  town?: string;
  /** Present for film records: the image above is the poster frame. */
  video?: string;
  /** Natural orientation, used to vary the archive grid. */
  orientation?: "portrait" | "landscape" | "square";
}

const police: GalleryItem[] = Array.from({ length: 23 }, (_, i) => ({
  src: `/images/police_area_command/review${i + 1}.webp`,
  alt: `Commissioning of the Police Area Command, Ijebu-Igbo — photograph ${i + 1}`,
  caption: "Commissioning of the Police Area Command, Ijebu-Igbo",
  category: "Community events" as const,
  orientation: "landscape" as const,
}));

const RECORDED: GalleryItem[] = [
  // Royal ceremonies & festivals — Ojude Oba Orimolusi 2026 (film)
  {
    src: "/images/events/kabiyesi-horse-gift-ojude-oba-2026.webp",
    video: "/videos/events/kabiyesi-horse-gift-ojude-oba-2026.mp4",
    alt: "Film: the Kabiyesi receives a horse at Ojude Oba Orimolusi 2026",
    caption: "Egbe Bobagunwa Asiwaju Orimolu present the Kabiyesi with a horse — Ojude Oba Orimolusi 2026",
    category: "Royal ceremonies",
    orientation: "portrait",
  },
  {
    src: "/images/events/ojude-oba-2026-otunba-atunlunto.webp",
    video: "/videos/events/ojude-oba-2026-otunba-atunlunto.mp4",
    alt: "Film: Otunba Atunlunto at Ojude Oba Orimolusi 2026",
    caption: "Otunba Atunlunto at Ojude Oba Orimolusi 2026",
    category: "Royal ceremonies",
    orientation: "portrait",
  },
  {
    src: "/images/events/ojude-oba-2026-nollywood-stars.webp",
    video: "/videos/events/ojude-oba-2026-nollywood-stars.mp4",
    alt: "Film: Nollywood stars in aso-oke at Ojude Oba Orimolusi 2026",
    caption: "Nollywood stars celebrate at Ojude Oba Orimolusi 2026",
    category: "Cultural festivals",
    orientation: "portrait",
  },
  {
    src: "/images/events/ojude-oba-2026-saheed-osupa.webp",
    video: "/videos/events/ojude-oba-2026-saheed-osupa.mp4",
    alt: "Film: crowds at Saheed Osupa's performance, Ojude Oba Orimolusi 2026",
    caption: "Saheed Osupa performs at Ojude Oba Orimolusi 2026",
    category: "Cultural festivals",
    orientation: "landscape",
  },

  // Royal personalities
  { src: "/images/oba-jaiyeoba-portrait.webp", alt: "Oba Lawrence Jaiyeoba Adebajo, the reigning Orimolusi of Ijebu-Igbo", caption: "HRM Oba Lawrence Jaiyeoba Adebajo, the Orimolusi of Ijebu-Igbo", category: "Royal personalities", orientation: "portrait" },
  { src: "/images/oke-sopen/oba-sopenlukale-mufutau-adesesan-yusuf.webp", alt: "Oba (Dr.) M. A. Yusuf, the Sopenlukale of Oke-Sopen, seated on a gilded throne", caption: "Oba (Dr.) M. A. Yusuf, Erinkitola I — the Sopenlukale of Oke-Sopen", category: "Royal personalities", town: "oke-sopen", orientation: "portrait" },
  { src: "/images/ojowo/oba-olokine-abdulrasheed-banjo.webp", alt: "Oba Abdulrasheed Abayomi Banjo, the Olokine of Ojowo, holding a white horsetail whisk", caption: "Oba Abdulrasheed Abayomi Banjo, PhD — the Olokine of Ojowo", category: "Royal personalities", town: "ojowo", orientation: "portrait" },
  { src: "/images/ojowo/olori-olokine-ojowo.webp", alt: "Olori Oluyinka Banjo, the Olori Olokine of Ojowo", caption: "HRH Olori Oluyinka Banjo, FISLT — the Olori Olokine of Ojowo", category: "Royal personalities", town: "ojowo", orientation: "portrait" },
  { src: "/images/atikori/oba-keegbo-ibitoye-solaja.webp", alt: "Oba Ibitoye Solaja, the Keegbo of Atikori, seated in blue agbada", caption: "Alayeluwa Kabiyesi Oba Ibitoye Solaja, JP — the Keegbo of Atikori", category: "Royal personalities", town: "atikori", orientation: "portrait" },
  { src: "/images/atikori/olori-yemisi-solaja.webp", alt: "Olori Yemisi Solaja, the Olori Keegbo of Atikori", caption: "Olori Yemisi Solaja — the Olori Keegbo of Atikori", category: "Royal personalities", town: "atikori", orientation: "portrait" },
  { src: "/images/oke-agbo/oba-bejeroku-stephen-adekoya.webp", alt: "Oba Stephen Adekoya, the Bejeroku of Oke-Agbo, in white attire", caption: "HRH Oba Stephen Adekoya — the Bejeroku of Oke-Agbo", category: "Royal personalities", town: "oke-agbo", orientation: "portrait" },
  { src: "/images/japara/oba-abijaparako-aderemi-adewale-ogunye.webp", alt: "Oba Aderemi Adewale Ogunye, the Abijaparako of Japara, wearing a beaded crown", caption: "HRH Oba Aderemi Adewale Ogunye, JP — the Abijaparako of Japara", category: "Royal personalities", town: "japara", orientation: "portrait" },
  { src: "/images/imope-ijebu/oba-onimope-tajudeen-omotayo.webp", alt: "Oba Tajudeen Kolawole Omotayo, the Onimope of Imope-Ijebu", caption: "HRH Oba Tajudeen Kolawole Ibirogbo Adesujibomi Omotayo — the Onimope of Imope-Ijebu", category: "Royal personalities", town: "imope-ijebu", orientation: "square" },
  { src: "/images/aparaki/oba-alaparaki-julius-benedict-ogunfowora.webp", alt: "Oba Prof. Julius Adeniyi Benedict-Ogunfowora, the Alaparaki of Aparaki", caption: "HRH Oba Prof. Julius Adeniyi Benedict-Ogunfowora — the Alaparaki of Aparaki", category: "Royal personalities", town: "aparaki", orientation: "square" },

  // Historical photographs
  { src: "/images/oba-adeboye-2.webp", alt: "Archival photograph of Late Oba Joel Adeboye in beaded crown and robes", caption: "Late Oba Joel Adeboye, Orimolusi of Ijebu-Igbo (1947–1955)", category: "Historical photographs", orientation: "portrait" },
  { src: "/images/oba-adeboye.webp", alt: "Commemorative portrait of Late Oba Joel Adeboye, Orimolusi 1947–1955", caption: "In honour of a revered king — Late Oba Joel Adeboye, 1947–1955", category: "Historical photographs", orientation: "portrait" },
  { src: "/images/japara/japara-immediate-past-obas.webp", alt: "Portraits of the immediate past rulers of Japara", caption: "The immediate past rulers of Japara", category: "Historical photographs", town: "japara", orientation: "portrait" },

  // Traditional institutions
  { src: "/images/ijebu-igbo-council-of-obas.webp", alt: "Portraits of the Ijebu-Igbo Council of Obas", caption: "The Ijebu-Igbo Council of Obas", category: "Traditional institutions", orientation: "portrait" },
  { src: "/images/ijebu-traditional-council-chart.webp", alt: "Chart of the Traditional Council of Ijebu-Igbo: the Orimolusi, five Town Obas, Olori-Ilu towns and Baales", caption: "The Traditional Council of Ijebu-Igbo", category: "Traditional institutions", orientation: "landscape" },
  { src: "/images/oke-sopen/iledi-osugbo-ibile.webp", alt: "The Iledi Osugbo Ibile building in Oke-Sopen", caption: "Iledi Osugbo Ibile, Oke-Sopen", category: "Traditional institutions", town: "oke-sopen", orientation: "landscape" },
  { src: "/images/oke-sopen/customary-court.webp", alt: "The customary court building in Oke-Sopen", caption: "Customary Court, Oke-Sopen", category: "Traditional institutions", town: "oke-sopen", orientation: "landscape" },
  { src: "/images/japara/japara-current-chiefs.webp", alt: "Portraits of the current chiefs of Japara", caption: "The current chiefs of Japara", category: "Traditional institutions", town: "japara", orientation: "portrait" },
  { src: "/images/ojowo/ojowo-administration.webp", alt: "The administration of Ojowo", caption: "The administration of Ojowo", category: "Traditional institutions", town: "ojowo", orientation: "landscape" },

  // Historical landmarks
  { src: "/images/aafin-orimolusi-palace.webp", alt: "The gate of Aafin Orimolusi, the palace of the Orimolusi of Ijebu-Igbo", caption: "Aafin Orimolusi — the palace of the Orimolusi", category: "Historical landmarks", orientation: "landscape" },
  { src: "/images/oke-sopen/royal-archway-oba-sopenlukale.webp", alt: "The royal archway of the Sopenlukale in Oke-Sopen", caption: "The royal archway of the Sopenlukale, Oke-Sopen", category: "Historical landmarks", town: "oke-sopen", orientation: "landscape" },
  { src: "/images/oke-sopen/molusi-college.webp", alt: "The gate of Molusi College, Ijebu-Igbo", caption: "Molusi College — Ijebu-Igbo's first secondary school, founded 1949", category: "Historical landmarks", town: "oke-sopen", orientation: "landscape" },
  { src: "/images/oke-sopen/obada-market.webp", alt: "Aerial view of Obada Market with stalls and umbrellas", caption: "Obada Market", category: "Historical landmarks", town: "oke-sopen", orientation: "landscape" },
  { src: "/images/atikori/atikori-market.webp", alt: "Traders and umbrellas along Atikori Market", caption: "Atikori Market", category: "Historical landmarks", town: "atikori", orientation: "landscape" },
  { src: "/images/atikori/st-james-church-atikori.webp", alt: "St. James Anglican Church, Atikori", caption: "St. James Anglican Church, Atikori", category: "Historical landmarks", town: "atikori", orientation: "landscape" },
  { src: "/images/atikori/oke-oyinbo-colonial-office.webp", alt: "The old colonial office building at Oke-Oyinbo, Atikori", caption: "The colonial office at Oke-Oyinbo, Atikori", category: "Historical landmarks", town: "atikori", orientation: "landscape" },
  { src: "/images/oke-sopen/ijebu-igbo-town-hall.webp", alt: "Ijebu-Igbo Town Hall", caption: "Ijebu-Igbo Town Hall", category: "Historical landmarks", town: "oke-sopen", orientation: "landscape" },
  { src: "/images/ojowo/ojowo-important-places.webp", alt: "A collage of important places in Ojowo, including the Ojowo Palace and Sarepowo Market", caption: "Important places in Ojowo", category: "Historical landmarks", town: "ojowo", orientation: "landscape" },
  { src: "/images/atikori/muslim-praying-ground-oke-alafia-atikori.webp", alt: "The Muslim praying ground at Oke-Alafia, Atikori", caption: "Muslim praying ground, Oke-Alafia, Atikori", category: "Historical landmarks", town: "atikori", orientation: "landscape" },

  // Community events
  { src: "/images/atikori/atikori-football-team.webp", alt: "The Atikori football team posing for a team photograph", caption: "Atikori Football Team", category: "Community events", town: "atikori", orientation: "landscape" },
  { src: "/images/japara/japara-projects-achievements-1.webp", alt: "Projects completed in Japara over the last ten years", caption: "Japara community projects of the last ten years", category: "Community events", town: "japara", orientation: "portrait" },
  ...police,
];

/** Places recorded on the town pages, added to the archive where not already present. */
const PLACE_PHOTOS: GalleryItem[] = PLACES.filter((p) => !RECORDED.some((r) => r.src === p.image)).map((p) => ({
  src: p.image,
  alt: p.name + ", " + p.town,
  caption: p.name + ", " + p.town,
  category: "Town places",
  town: TOWNS.find((t) => t.name === p.town)?.key,
  orientation: "landscape",
}));

export const ARCHIVE: GalleryItem[] = [...RECORDED, ...PLACE_PHOTOS];
