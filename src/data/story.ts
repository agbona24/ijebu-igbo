/**
 * The homepage story: six scenes, told with photographs already in the
 * archive. Headlines are editorial, not historical claims. Where the archive
 * has no photograph yet (for example local food), a scene shows a clearly
 * marked placeholder instead of a stand-in image.
 */

export interface StoryImage {
  src: string;
  alt: string;
  /** object-position for landscape and portrait crops */
  position?: string;
  mobilePosition?: string;
  caption?: string;
  href?: string;
}

export interface StoryPlaceholder {
  placeholder: true;
  label: string;
  note: string;
  href: string;
}

export type StoryTile = StoryImage | StoryPlaceholder;
export const isPlaceholder = (t: StoryTile): t is StoryPlaceholder => "placeholder" in t;

export interface StoryScene {
  id: string;
  number: string;
  name: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: { label: string; to: string };
  background: StoryImage;
  tiles?: StoryTile[];
  chips?: { label: string; to: string }[];
}

export const STORY_SCENES: StoryScene[] = [
  {
    id: "arrival",
    number: "01",
    name: "The Arrival",
    eyebrow: "Ijebu-Igbo Heritage",
    title: "Discover Ijebu-Igbo.",
    body:
      "Explore the people, royal institutions, seven towns, history, culture, food and stories that define Ijebu-Igbo — a heritage worth preserving and a future worth discovering.",
    cta: { label: "Explore Our Heritage", to: "/heritage" },
    background: {
      src: "/images/hero/heritage-banner-1774.webp",
      alt: "His Royal Majesty Oba Lawrence Jaiyeoba Adebajo, the Orimolusi of Ijebu-Igbo, seated at sunset with the Ijebu-Igbo arch behind him",
      position: "60% 32%",
      mobilePosition: "50% 30%",
    },
  },
  {
    id: "land",
    number: "02",
    name: "The Land",
    eyebrow: "Seven towns",
    title: "Seven Towns. One Shared Heritage.",
    body:
      "Oke-Sopen, Ojowo, Atikori, Oke-Agbo, Japara, Imope-Ijebu and Aparaki: seven towns, each with its own Oba, under the Orimolusi at Oke-Sopen.",
    cta: { label: "Meet the seven towns", to: "/explore/towns" },
    background: {
      src: "/images/oke-sopen/obada-market.webp",
      alt: "Rooftops and market umbrellas at Obada Market, Oke-Sopen, seen from above",
      position: "50% 40%",
      mobilePosition: "40% 50%",
    },
  },
  {
    id: "royal",
    number: "03",
    name: "The Royal Institution",
    eyebrow: "The Orimolusi",
    title: "An Institution Rooted in History.",
    body: "Discover the royal institution, traditional leadership and enduring values that have shaped Ijebu-Igbo.",
    cta: { label: "The Royal Institution", to: "/royal" },
    background: {
      src: "/images/story/aafin-orimolusi-palace-960.webp",
      alt: "The gate of the Aafin Orimolusi palace",
      position: "50% 40%",
    },
    tiles: [
      {
        src: "/images/hero/orimolusi-portrait-1200.webp",
        alt: "Portrait of His Royal Majesty Oba Lawrence Jaiyeoba Adebajo, the Orimolusi of Ijebu-Igbo",
        position: "50% 18%",
        caption: "Oba Lawrence Jaiyeoba Adebajo, the Orimolusi of Ijebu-Igbo",
        href: "/royal/orimolusi/jaiyeoba-adebajo",
      },
    ],
  },
  {
    id: "people",
    number: "04",
    name: "The People",
    eyebrow: "Our people",
    title: "Defined by Its People.",
    body: "Founders, rulers, scholars, chiefs and builders: the people of Ijebu-Igbo, past and present, each with a permanent record.",
    cta: { label: "The people directory", to: "/people" },
    background: { src: "/images/japara/japara-current-chiefs.webp", alt: "", position: "50% 30%" },
    chips: [
      { label: "Heroes & Legends", to: "/people/heroes" },
      { label: "Political Leaders", to: "/people/political-leaders" },
      { label: "Distinguished Personalities", to: "/people" },
      { label: "Entrepreneurs", to: "/people/entrepreneurs" },
      { label: "Academics", to: "/people/academics" },
      { label: "Community Builders", to: "/people/community-leaders" },
    ],
  },
  {
    id: "culture",
    number: "05",
    name: "Our Culture",
    eyebrow: "Culture & festivals",
    title: "A Culture That Lives Through Generations.",
    body: "Festivals and ceremonies, music and dress, the Osugbo and the regberegbe societies: a culture carried from one generation to the next.",
    cta: { label: "Culture & traditions", to: "/heritage/culture" },
    background: {
      src: "/images/events/kabiyesi-horse-gift-ojude-oba-2026.webp",
      alt: "",
      position: "50% 40%",
    },
    tiles: [
      {
        src: "/images/events/kabiyesi-horse-gift-ojude-oba-2026.webp",
        alt: "Staffs raised in celebration during Ojude Oba 2026",
        position: "50% 35%",
        caption: "Ojude Oba, 2026",
        href: "/heritage/festivals",
      },
      {
        src: "/images/events/ojude-oba-2026-saheed-osupa.webp",
        alt: "Crowds gathered for music during Ojude Oba 2026",
        position: "50% 50%",
        caption: "Music at Ojude Oba",
        href: "/heritage/music-and-dance",
      },
      {
        src: "/images/oke-sopen/iledi-osugbo-ibile.webp",
        alt: "The Iledi Osugbo Ibile building in Oke-Sopen",
        position: "50% 55%",
        caption: "Iledi Osugbo Ibile, Oke-Sopen",
        href: "/heritage/customs",
      },
      {
        placeholder: true,
        label: "Food of Ijebu-Igbo",
        note: "Photographs of local dishes are being gathered",
        href: "/heritage/food",
      },
    ],
  },
  {
    id: "future",
    number: "06",
    name: "Our Future",
    eyebrow: "Modern Ijebu-Igbo",
    title: "Preserving Yesterday. Building Tomorrow.",
    body: "Schools and a polytechnic, markets and businesses, community projects and a new generation: the Ijebu-Igbo of today and tomorrow.",
    cta: { label: "Discover Ijebu-Igbo today", to: "/discover" },
    background: {
      src: "/images/story/abraham-adesanya-polytechnic-1100.webp",
      alt: "",
      position: "50% 50%",
    },
    tiles: [
      {
        src: "/images/story/abraham-adesanya-polytechnic-1100.webp",
        alt: "The entrance of Abraham Adesanya Polytechnic, Atikori",
        position: "50% 55%",
        caption: "Abraham Adesanya Polytechnic",
        href: "/explore/education",
      },
      {
        src: "/images/story/atikori-football-team-900.webp",
        alt: "The Atikori football team with supporters",
        position: "50% 35%",
        caption: "Atikori football team",
        href: "/towns/atikori",
      },
      {
        src: "/images/story/atikori-market-900.webp",
        alt: "Traders and shoppers at Atikori market",
        position: "50% 50%",
        caption: "Atikori market",
        href: "/discover/shopping",
      },
      {
        src: "/images/oke-sopen/oou-annex.webp",
        alt: "The OOU annex building in Oke-Sopen",
        position: "50% 50%",
        caption: "OOU annex, Oke-Sopen",
        href: "/explore/education",
      },
      {
        placeholder: true,
        label: "Development projects",
        note: "Photographs of new projects are being gathered",
        href: "/discover/development",
      },
    ],
  },
];

/** Portraits shown in the People scene: records with real photographs. */
export const STORY_PEOPLE = [
  "oba-lawrence-jaiyeoba-adebajo",
  "oba-joel-adeboye",
  "ayodele-francis-ogunye",
  "olori-yemisi-solaja",
  "babatunde-babatomiwa-rowaiye",
  "adedotun-olukorede-fasanya",
  "ademola-adewumi-dayo",
];
