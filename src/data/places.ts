/**
 * Places of interest across Ijebu-Igbo.
 *
 * Every entry is a place already recorded on the site (the town pages and the
 * original Visit page), with the photograph the site already holds. Short
 * descriptions are reused from existing site text; where the site has no text
 * for a place, none is invented and the card points to its town page instead.
 */

export const PLACE_CATEGORIES = ["Culture & Heritage", "Landmarks", "Institutions", "Recreation", "Community"] as const;
export type PlaceCategory = (typeof PLACE_CATEGORIES)[number];

export interface Place {
  id: string;
  name: string;
  town: string;
  /** Town page that lists the place. */
  href: string;
  category: PlaceCategory;
  image: string;
  description?: string;
  /** Library article with more on the place, when one exists. */
  article?: string;
  mapQuery?: string;
}

const os = (image: string) => `/images/oke-sopen/${image}.webp`;

const OKE_SOPEN = (id: string, name: string, image: string, category: PlaceCategory, extra: Partial<Place> = {}): Place => ({
  id,
  name,
  town: "Oke-Sopen",
  href: "/towns/oke-sopen",
  category,
  image: os(image),
  article: "heritage-places-of-oke-sopen",
  ...extra,
});

export const PLACES: Place[] = [
  {
    id: "aafin-orimolusi-palace",
    name: "Aafin Orimolusi Palace",
    town: "Oke-Sopen",
    href: "/royal/institutions",
    category: "Culture & Heritage",
    image: "/images/aafin-orimolusi-palace.webp",
    description: "The official residence of the Orimolusi of Ijebu-Igbo and the seat of traditional authority in the kingdom.",
    article: "who-is-the-orimolusi-of-ijebu-igbo",
    mapQuery: "Aafin Orimolusi Palace, Ijebu-Igbo, Ogun State, Nigeria",
  },
  OKE_SOPEN("royal-archway", "Royal Archway, Palace of the Sopenlukale", "royal-archway-oba-sopenlukale", "Culture & Heritage", {
    description: "The archway announcing the palace of the Sopenlukale of Oke-Sopen.",
  }),
  OKE_SOPEN("iledi-osugbo-ibile", "Iledi Osugbo Ibile", "iledi-osugbo-ibile", "Culture & Heritage", { article: "ijebu-igbo-osugbo-society" }),
  {
    id: "st-james-church-atikori",
    name: "St James Anglican Church",
    town: "Atikori",
    href: "/towns/atikori",
    category: "Culture & Heritage",
    image: "/images/atikori/st-james-church-atikori.webp",
    description: "The first and oldest church in Ijebu-Igbo, a living monument to the earliest introduction of Christianity into the region.",
    article: "heritage-places-of-atikori",
  },
  {
    id: "oke-oyinbo-colonial-office",
    name: "Oke-Oyinbo Colonial Office",
    town: "Atikori",
    href: "/towns/atikori",
    category: "Culture & Heritage",
    image: "/images/atikori/oke-oyinbo-colonial-office.webp",
    description: "The former office of the colonial administration, marking Atikori's place in the colonial-era history of the region.",
    article: "heritage-places-of-atikori",
  },
  {
    id: "ojowo-important-places",
    name: "Important Places in Ojowo",
    town: "Ojowo",
    href: "/towns/ojowo",
    category: "Culture & Heritage",
    image: "/images/ojowo/ojowo-important-places.webp",
    description: "Landmarks, meeting grounds and community spaces that have shaped daily life in Ojowo under the Olokine.",
    article: "heritage-places-of-ojowo",
  },

  OKE_SOPEN("town-hall", "Ijebu-Igbo Town Hall", "ijebu-igbo-town-hall", "Landmarks"),
  OKE_SOPEN("arobieke-house", "Arobieke House", "arobieke-house", "Landmarks"),
  OKE_SOPEN("central-mosque", "Ijebu-Igbo Central Mosque", "ijebu-igbo-central-mosque", "Landmarks", { article: "religion-in-ijebu-igbo" }),
  OKE_SOPEN("ansar-ud-deen", "Ansar-Ud-Deen Central Mosque", "ansar-ud-deen-central-mosque", "Landmarks", { article: "religion-in-ijebu-igbo" }),
  OKE_SOPEN("st-thomas", "St. Thomas Church", "st-thomas-church", "Landmarks", { article: "religion-in-ijebu-igbo" }),
  OKE_SOPEN("st-john-olokuta", "St. John's Church, Olokuta", "st-john-church-olokuta", "Landmarks", { article: "religion-in-ijebu-igbo" }),
  OKE_SOPEN("michael-adenuga-memorial", "Michael Adenuga Memorial Anglican Church", "michael-adenuga-memorial-church", "Landmarks", { article: "religion-in-ijebu-igbo" }),
  {
    id: "muslim-praying-ground",
    name: "Muslim Praying Ground, Oke Alafia",
    town: "Atikori",
    href: "/towns/atikori",
    category: "Landmarks",
    image: "/images/atikori/muslim-praying-ground-oke-alafia-atikori.webp",
    description: "A long-standing open-air praying ground serving the Muslim community of Atikori during Eid and other communal prayers.",
    article: "religion-in-ijebu-igbo",
  },

  OKE_SOPEN("molusi-college", "Molusi College", "molusi-college", "Institutions", { article: "molusi-college-ijebu-igbo-history" }),
  {
    id: "abraham-adesanya-polytechnic",
    name: "Abraham Adesanya Polytechnic",
    town: "Atikori",
    href: "/towns/atikori",
    category: "Institutions",
    image: "/images/atikori/abraham-adesanya-polytechnic-atikori.webp",
    description: "A tertiary institution named in honour of the late Chief Abraham Adesanya, a towering figure in Yoruba and Nigerian politics.",
    article: "education-in-ijebu-igbo-schools",
  },
  OKE_SOPEN("sopen-comprehensive", "Sopen Comprehensive High School", "sopen-comprehensive-high-school", "Institutions", { article: "education-in-ijebu-igbo-schools" }),
  OKE_SOPEN("moslem-primary", "Moslem Primary School", "moslem-primary-school", "Institutions", { article: "education-in-ijebu-igbo-schools" }),
  OKE_SOPEN("abusi-odumare", "Abusi Odumare Academy", "abusi-odumare-academy", "Institutions", { article: "education-in-ijebu-igbo-schools" }),
  OKE_SOPEN("lg-secretariat", "Ijebu-North LG Secretariat", "ijebu-north-secretariat", "Institutions", { article: "ijebu-north-lga-headquarters-ijebu-igbo" }),
  OKE_SOPEN("customary-court", "Customary Court, Ijebu-Igbo", "customary-court", "Institutions"),
  OKE_SOPEN("topon-police", "Topon Police Divisional Headquarters", "topon-police-station", "Institutions"),
  {
    id: "police-area-command",
    name: "Police Area Command, Ijebu-Igbo",
    town: "Ijebu-Igbo",
    href: "/library/police-area-command-ijebu-igbo",
    category: "Institutions",
    image: "/images/police_area_command/review1.webp",
    description: "Commissioned as the 14th Police Area Command in Ogun State.",
    article: "police-area-command-ijebu-igbo",
  },
  OKE_SOPEN("oou-annex", "OOU Teaching Hospital Annex, Obada", "oou-annex", "Institutions"),
  OKE_SOPEN("maternity-obada", "Maternity, Obada", "maternity-obada", "Institutions"),

  OKE_SOPEN("abidap-hotel", "Abidap Hotel & Suites", "abidap-hotel", "Recreation", { article: "where-to-stay-in-ijebu-igbo" }),
  OKE_SOPEN("rolatex-hotel", "Rolatex Hotel", "rolatex-hotel", "Recreation", { article: "where-to-stay-in-ijebu-igbo" }),
  OKE_SOPEN("abinugbola-suites", "Abinugbola Suites & Apartments", "abinugbola-suites-apartments", "Recreation", { article: "where-to-stay-in-ijebu-igbo" }),
  OKE_SOPEN("de-royale-hall", "De Royale Classic Hall", "de-royale-classic-hall", "Recreation", { article: "things-to-do-in-ijebu-igbo" }),
  OKE_SOPEN("omoilu-centre", "Omoilu Foundation Event Centre", "omoilu-event-centre", "Recreation", { article: "things-to-do-in-ijebu-igbo" }),
  OKE_SOPEN("yucateco-arena", "Yucateco Arena", "yucateco-arena", "Recreation"),
  OKE_SOPEN("chicken-and-co", "Chicken & Co", "chicken-and-co", "Recreation", { article: "one-day-itinerary-ijebu-igbo" }),
  OKE_SOPEN("aroso-food-empire", "Aroso Food Empire", "aroso-food-empire", "Recreation", { article: "one-day-itinerary-ijebu-igbo" }),
  OKE_SOPEN("sweet-world-foods", "Sweet World Foods Lounge & Restaurant", "sweet-word-food", "Recreation"),

  OKE_SOPEN("obada-market", "Obada Market", "obada-market", "Community", { article: "market-economy-women-traders-ijebu-igbo" }),
  OKE_SOPEN("obada-motor-park", "Obada Motor Park", "obada-motor-park", "Community", { article: "lagos-to-ijebu-igbo-road-trip" }),
  {
    id: "atikori-football-team",
    name: "Atikori Football Team",
    town: "Atikori",
    href: "/towns/atikori",
    category: "Community",
    image: "/images/atikori/atikori-football-team.webp",
    description: "A vehicle for community pride and youth development, carrying the name of Atikori forward with discipline and passion.",
  },
  {
    id: "japara-projects",
    name: "Japara Community Projects",
    town: "Japara",
    href: "/towns/japara",
    category: "Community",
    image: "/images/japara/japara-projects-achievements-1.webp",
    description: "Community projects and achievements recorded in Japara, including school renovation by the Abijaparako In-Council.",
  },
  OKE_SOPEN("park-and-shop", "Park & Shop Supermart", "park-and-shop-store", "Community"),
  OKE_SOPEN("post-office", "Post Office", "post-office", "Community"),
  OKE_SOPEN("fire-station", "Fire Station", "fire-station", "Community"),
  OKE_SOPEN("water-corporation", "Water Corporation Office", "water-corporation", "Community"),
  OKE_SOPEN("wema-bank", "Wema Bank", "wema-bank", "Community", { article: "money-currency-tips-visiting-ijebu-igbo" }),
  OKE_SOPEN("polaris-bank", "Polaris Bank", "polaris-bank", "Community", { article: "money-currency-tips-visiting-ijebu-igbo" }),
  OKE_SOPEN("fcmb-bank", "FCMB Bank", "fcmb-bank", "Community", { article: "money-currency-tips-visiting-ijebu-igbo" }),
];

/** Towns whose places have not been recorded yet. */
export const TOWNS_WITHOUT_PLACES = ["Oke-Agbo", "Imope-Ijebu", "Aparaki"];
