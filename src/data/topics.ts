import { BLOG_POSTS, type BlogPost } from "@/data/blogPosts";

/**
 * The portal's topic map: every subject the site covers, where it lives, and
 * which Heritage Library articles belong to it. Article lists are built from
 * slugs that already exist, so nothing here adds new historical claims.
 */

export interface TopicShelf {
  id: string;
  eyebrow: string;
  title: string;
  /** Short framing written from the articles on the shelf. */
  intro: string;
  slugs: string[];
  /** When a shelf has no documented material yet, say so and invite records. */
  empty?: { title: string; body: string; type: string };
  /** Places already recorded on the site that belong on this shelf. */
  places?: { name: string; image: string; note: string; href: string }[];
}

export interface Topic {
  key: string;
  label: string;
  href: string;
  blurb: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  /** Shown as "being documented" rather than hidden when content is thin. */
  documenting?: boolean;
  slugs?: string[];
}

export const posts = (slugs: string[]): BlogPost[] =>
  slugs.map((s) => BLOG_POSTS.find((p) => p.slug === s)).filter((p): p is BlogPost => Boolean(p));

/* ── Culture & festivals ─────────────────────────────────────────────── */

export const CULTURE_SHELVES: TopicShelf[] = [
  {
    id: "festivals",
    eyebrow: "Festivals",
    title: "Festivals & celebrations",
    intro: "Ojude Oba brings the sons and daughters of Ijebu-Igbo home to honour the Orimolusi, alongside the older rites of the Agemo priesthood.",
    slugs: ["ojude-oba-festival-ijebu-igbo", "when-is-ojude-oba-2026", "agemo-priesthood-ijebu-igbo", "coronation-traditions-ijebu-igbo"],
  },
  {
    id: "language",
    eyebrow: "Language & oral tradition",
    title: "Oriki, proverbs & the Ijebu dialect",
    intro: "Praise poetry, naming and proverbs carry the memory of families and towns from one generation to the next.",
    slugs: ["what-is-oriki-yoruba-praise-poetry", "oriki-oke-sopen-full-text", "oriki-of-oba-sopenlukale", "ijebu-dialect-of-yoruba", "yoruba-naming-culture-ijebu-igbo", "yoruba-proverbs-ijebu-igbo-wisdom"],
  },
  {
    id: "arts",
    eyebrow: "Dress, music & ceremony",
    title: "Attire, drumming & royal ceremony",
    intro: "From royal regalia to the talking drum, the look and sound of Ijebu-Igbo's ceremonies.",
    slugs: ["traditional-attire-ijebu-igbo", "talking-drum-music-culture-ijebu-igbo", "ijebu-igbo-chieftaincy-titles-explained"],
  },
  {
    id: "society",
    eyebrow: "Society & belief",
    title: "Faith, societies & community life",
    intro: "Christianity, Islam and traditional institutions such as the Osugbo live side by side, and age-grade clubs bind each generation together.",
    slugs: ["religion-in-ijebu-igbo", "ijebu-igbo-osugbo-society", "regberegbe-societies-ijebu-igbo", "ijebu-igbo-quarters-and-odo-explained"],
  },
  {
    id: "food",
    eyebrow: "Food & cuisine",
    title: "The Ijebu-Igbo table",
    intro: "Markets and the women traders who run them have long fed the kingdom.",
    slugs: ["market-economy-women-traders-ijebu-igbo"],
    places: [
      { name: "Obada Market", image: "/images/oke-sopen/obada-market.webp", note: "Oke-Sopen", href: "/towns/oke-sopen" },
      { name: "Aroso Food Empire", image: "/images/oke-sopen/aroso-food-empire.webp", note: "Oke-Sopen", href: "/towns/oke-sopen" },
      { name: "Chicken & Co", image: "/images/oke-sopen/chicken-and-co.webp", note: "Oke-Sopen", href: "/towns/oke-sopen" },
      { name: "Sweet World Foods Lounge & Restaurant", image: "/images/oke-sopen/sweet-word-food.webp", note: "Oke-Sopen", href: "/towns/oke-sopen" },
    ],
    empty: {
      title: "Recipes and food traditions are still being documented",
      body: "Share a family recipe, a festival dish or the story of a local food, and the archive team will review it before publication.",
      type: "food",
    },
  },
];

/* ── People ──────────────────────────────────────────────────────────── */

export const PEOPLE_SHELVES: TopicShelf[] = [
  {
    id: "the-people",
    eyebrow: "The people",
    title: "Who the Ijebu-Igbo people are",
    intro: "Farmers, traders and hosts: the character, origins and numbers of the people who make up the seven towns.",
    slugs: ["ijebu-igbo-hospitality-and-people", "is-ijebu-igbo-yoruba-or-igbo", "ijebu-igbo-population-demographics", "market-economy-women-traders-ijebu-igbo"],
  },
  {
    id: "notable",
    eyebrow: "Notable people",
    title: "Sons & daughters of Ijebu-Igbo",
    intro: "Academics, leaders and public figures from the seven towns, alongside the royal fathers who lead them.",
    slugs: ["notable-people-from-ijebu-igbo", "current-orimolusi-oba-jaiyeoba-profile", "ijebu-igbo-town-obas-at-a-glance", "obas-council-second-in-command-sopenlukale"],
    empty: {
      title: "Help build the directory of notable people",
      body: "Politicians, public servants, artists, athletes and community builders deserve their own profiles. Send a name with sources and the archive team will review it.",
      type: "person",
    },
  },
  {
    id: "founders",
    eyebrow: "Founders",
    title: "The founders",
    intro: "The hunters and the trader-princess remembered as the founders of the kingdom.",
    slugs: ["who-was-ogunelegi", "who-was-princess-sopenlukale", "ugbo-marun-un-five-hunting-camps"],
  },
  {
    id: "leadership",
    eyebrow: "Leadership",
    title: "Women, chiefs & civic life",
    intro: "Iyalode, Erelu and Olori, the chieftaincy ladder and the local government seated in Oke-Sopen.",
    slugs: ["women-in-ijebu-igbo-traditional-leadership", "ijebu-igbo-chieftaincy-titles-explained", "ijebu-north-lga-headquarters-ijebu-igbo", "police-area-command-ijebu-igbo"],
  },
  {
    id: "education",
    eyebrow: "Education",
    title: "Schools & learning",
    intro: "From Molusi College to Abraham Adesanya Polytechnic.",
    slugs: ["education-in-ijebu-igbo-schools", "molusi-college-ijebu-igbo-history"],
  },
];

/* ── The portal: every topic and its home ────────────────────────────── */

export const EXPLORE: Topic[] = [
  {
    key: "royalty",
    label: "Royalty & Obas",
    href: "/royal/obas",
    blurb: "The Orimolusi, seven Town Obas and the council that binds them.",
    image: "/images/hero/orimolusi-portrait-480.webp",
    imageAlt: "Oba Lawrence Jaiyeoba Adebajo, the Orimolusi of Ijebu-Igbo",
    imagePosition: "50% 15%",
  },
  {
    key: "towns",
    label: "The Seven Towns",
    href: "/explore/towns",
    blurb: "Oke-Sopen, Ojowo, Atikori, Oke-Agbo, Japara, Imope-Ijebu and Aparaki.",
    image: "/images/oke-sopen/royal-archway-oba-sopenlukale.webp",
    imageAlt: "The royal archway in Oke-Sopen",
  },
  {
    key: "history",
    label: "History",
    href: "/heritage/timeline",
    blurb: "From five hunting camps to a kingdom of seven towns.",
    image: "/images/oba-adeboye.webp",
    imageAlt: "Archival portrait of Oba Joel Adeboye",
    imagePosition: "50% 15%",
  },
  {
    key: "culture",
    label: "Culture & Traditions",
    href: "/heritage/culture",
    blurb: "Oriki, dress, drumming, faith and the Osugbo.",
    image: "/images/oke-sopen/iledi-osugbo-ibile.webp",
    imageAlt: "Iledi Osugbo Ibile, Oke-Sopen",
  },
  {
    key: "festivals",
    label: "Festivals",
    href: "/heritage/culture#festivals",
    blurb: "Ojude Oba, Agemo and the coronation rites.",
    image: "/images/events/kabiyesi-horse-gift-ojude-oba-2026.webp",
    imageAlt: "Ojude Oba 2026 celebrations",
    imagePosition: "50% 30%",
  },
  {
    key: "people",
    label: "People & Leaders",
    href: "/people",
    blurb: "Founders, notable sons and daughters, chiefs and civic life.",
    image: "/images/atikori/olori-yemisi-solaja.webp",
    imageAlt: "Olori Yemisi Solaja of Atikori",
    imagePosition: "50% 20%",
  },
  {
    key: "food",
    label: "Food & Markets",
    href: "/heritage/culture#food",
    blurb: "Obada Market, women traders and the Ijebu-Igbo table.",
    image: "/images/oke-sopen/obada-market.webp",
    imageAlt: "Obada Market, Oke-Sopen",
    documenting: true,
  },
  {
    key: "visit",
    label: "Visit Ijebu-Igbo",
    href: "/explore/places",
    blurb: "Getting there, where to stay and what to see.",
    image: "/images/oke-sopen/abidap-hotel.webp",
    imageAlt: "Abidap Hotel, Oke-Sopen",
  },
];
