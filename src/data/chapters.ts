/**
 * The archive's chapter list: every subject the site intends to cover, in
 * reading order. A chapter with no dedicated page yet points to the closest
 * existing record and is marked `documenting`, so nothing is claimed that the
 * archive does not hold.
 */
export interface Chapter {
  title: string;
  /** One line describing what the chapter will hold. No historical claims. */
  line: string;
  href: string;
  image: string;
  imagePosition?: string;
  /** Still being gathered: shown honestly, with an invitation to contribute. */
  documenting?: boolean;
}

export const CHAPTERS: Chapter[] = [
  {
    title: "Historical Origin & Progenitors of Ijebu-Igbo",
    line: "The hunting camps, the founders and how a kingdom began.",
    href: "/heritage/timeline",
    image: "/images/oba-adeboye.webp",
    imagePosition: "50% 15%",
  },
  {
    title: "Location, Character & Neighbours",
    line: "Where Ijebu-Igbo sits in Ogun State, and the towns around it.",
    href: "/library/ijebu-igbo-location-ogun-state",
    image: "/images/places/ijebu-igbo-arch-sunset-1200.webp",
  },
  {
    title: "Milestones & Monuments",
    line: "The arches, halls and landmarks that mark the story.",
    href: "/explore/places",
    image: "/images/oke-sopen/royal-archway-oba-sopenlukale.webp",
  },
  {
    title: "Compounds & Settlements",
    line: "The seven towns and the quarters within them.",
    href: "/explore/towns",
    image: "/images/oke-sopen/arobieke-house.webp",
  },
  {
    title: "Culture & Occupations of the People",
    line: "Oriki, dress, drumming, faith, markets and trades.",
    href: "/heritage/culture",
    image: "/images/oke-sopen/iledi-osugbo-ibile.webp",
  },
  {
    title: "Festivals & Tourist Attractions",
    line: "Ojude Oba, the Agemo rites and places worth the journey.",
    href: "/heritage/culture#festivals",
    image: "/images/events/kabiyesi-horse-gift-ojude-oba-2026.webp",
    imagePosition: "50% 30%",
  },
  {
    title: "The Orimolusi of Ijebu-Igbo",
    line: "The paramount throne, its lineage and the council of Obas.",
    href: "/royal/obas",
    image: "/images/hero/orimolusi-portrait-800.webp",
    imagePosition: "50% 15%",
  },
  {
    title: "Heroes & Heroines of Ijebu-Igbo",
    line: "Founders, leaders and the people the town remembers.",
    href: "/people",
    image: "/images/atikori/olori-yemisi-solaja.webp",
    imagePosition: "50% 20%",
    documenting: true,
  },
  {
    title: "Builders of Modern Ijebu-Igbo",
    line: "Those who shaped the town as it stands today.",
    href: "/contribute",
    image: "/images/oke-sopen/oou-annex.webp",
    documenting: true,
  },
  {
    title: "Ijebu-Igbo Progressive Union",
    line: "The community union and its work for the town.",
    href: "/contribute",
    image: "/images/ijebu-igbo-council-of-obas.webp",
    documenting: true,
  },
  {
    title: "Politics & Its Impacts in Ijebu-Igbo",
    line: "Local government, public life and what followed from it.",
    href: "/library/ijebu-north-lga-headquarters-ijebu-igbo",
    image: "/images/oke-sopen/ijebu-north-secretariat.webp",
    documenting: true,
  },
  {
    title: "Traditional Judicial System",
    line: "The Osugbo, the customary courts and how disputes were settled.",
    href: "/library/ijebu-igbo-osugbo-society",
    image: "/images/oke-sopen/customary-court.webp",
    documenting: true,
  },
  {
    title: "Western Education: The Early Beginnings",
    line: "How formal schooling first reached Ijebu-Igbo.",
    href: "/library/education-in-ijebu-igbo-schools",
    image: "/images/oke-sopen/molusi-college.webp",
  },
  {
    title: "Schools in Ijebu-Igbo",
    line: "From Molusi College onward: the schools of the seven towns.",
    href: "/library/molusi-college-ijebu-igbo-history",
    image: "/images/oke-sopen/sopen-comprehensive-high-school.webp",
  },
  {
    title: "Hospitals in Ijebu-Igbo",
    line: "Healthcare in the town, past and present.",
    href: "/contribute",
    image: "/images/oke-sopen/maternity-obada.webp",
    documenting: true,
  },
];

export const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX"];
