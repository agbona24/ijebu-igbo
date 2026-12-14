/**
 * The historical journey of Ijebu-Igbo.
 *
 * Every entry is drawn from records already published on this site — the
 * town histories, the Orimolusi profiles and the Council of Obas records.
 * Undated oral history is labelled as such rather than given an invented date.
 */

export type Era = "Origins" | "Early Records" | "The Adeboye Era" | "Modern Era" | "Present Day";

export interface TimelineEntry {
  id: string;
  era: Era;
  /** Documented date or period, exactly as recorded */
  date: string;
  title: string;
  description: string;
  people?: string[];
  /** Related town keys (see src/data/towns.ts) */
  towns?: string[];
  image?: { src: string; alt: string; position?: string };
  link?: { to: string; label: string };
}

export const ERAS: { name: Era; span: string; summary: string }[] = [
  { name: "Origins", span: "Pre-1500s", summary: "Hunting camps become five founding towns." },
  { name: "Early Records", span: "1886 – 1942", summary: "The first recorded rulers of the towns." },
  { name: "The Adeboye Era", span: "1947 – 1955", summary: "The architect of modern Ijebu-Igbo." },
  { name: "Modern Era", span: "1960 – 2019", summary: "Local government, a vacant throne, new Obas." },
  { name: "Present Day", span: "2022 – today", summary: "The Orimolusi restored; seven Town Obas." },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: "founding",
    era: "Origins",
    date: "Pre-1500s",
    title: "The hunting camps unite",
    description:
      "Onayelu, Ogunelegi, Princess Sopenlukale and the Agemo priest Moki establish Ijebu-Igbo from five hunting camps — “Ugbo Marun-un” — with Onayelu installed at Oke-Tako as the first Oloja Ugbo, the first Orimolusi.",
    people: ["Onayelu", "Ogunelegi", "Princess Sopenlukale", "Moki"],
    towns: ["oke-sopen", "ojowo", "atikori", "oke-agbo", "japara"],
    link: { to: "/library/how-orimolusi-got-its-name", label: "How the Orimolusi got its name" },
  },
  {
    id: "kingdom-era",
    era: "Origins",
    date: "1500s – 1800s",
    title: "A flourishing kingdom",
    description:
      "Ijebu-Igbo grows into a trading centre known for its culture, craftsmanship and the Ojude Oba festival.",
  },
  {
    id: "ipara-war",
    era: "Origins",
    date: "Undated · oral history",
    title: "The Ipara War and the 3-2-2-2-1 formula",
    description:
      "Seriki Ogunsegun's Oke-Sopen army alone lifts the ceremonial left thigh of the war spoils — fixing the sharing formula still observed today: Oke-Sopen 3, Ojowo 2, Atikori 2, Oke-Agbo 2, Japara 1.",
    people: ["Seriki Ogunsegun"],
    towns: ["oke-sopen", "ojowo", "atikori", "oke-agbo", "japara"],
    link: { to: "/library/ijebu-igbo-sharing-formula-3-2-2-2-1", label: "The sharing formula, explained" },
  },
  {
    id: "oke-sopen-1886",
    era: "Early Records",
    date: "1886",
    title: "First recorded Bale of Oke-Sopen",
    description: "Seriki Ogunsegun of Igbaire / Odobotu becomes the first recorded Bale of Oke-Sopen, serving until 1899.",
    people: ["Seriki Ogunsegun"],
    towns: ["oke-sopen"],
    link: { to: "/royal/obas/sopenlukale", label: "Rulers of Oke-Sopen" },
  },
  {
    id: "ojowo-1896",
    era: "Early Records",
    date: "1896",
    title: "First recorded Baale of Ojowo",
    description: "Mootubo Lofi begins a twenty-eight-year tenure as Baale of Ojowo (1896 – 1924).",
    people: ["Mootubo Lofi"],
    towns: ["ojowo"],
    link: { to: "/royal/obas/olokine", label: "Rulers of Ojowo" },
  },
  {
    id: "japara-1909",
    era: "Early Records",
    date: "1909",
    title: "First recorded head of Japara",
    description: "Chief Otesile of the Lawusi Family heads Japara. In 1929 Chief E. O. Oduyemi brings Christianity to Japara through St. Luke's (Anglican) Church.",
    people: ["Chief Otesile", "Chief E. O. Oduyemi"],
    towns: ["japara"],
    link: { to: "/royal/obas/abijaparako", label: "Rulers of Japara" },
  },
  {
    id: "crown-1942",
    era: "Early Records",
    date: "1942",
    title: "The beaded crown is seized",
    description: "The beaded crown is seized from Oba Abraham Adesemowo. It would be recovered in 1950 under Oba Joel Adeboye.",
    people: ["Oba Abraham Adesemowo"],
  },
  {
    id: "adeboye-1947",
    era: "The Adeboye Era",
    date: "1947",
    title: "Oba Joel Adeboye ascends the throne",
    description:
      "Born Joel Sowunmi Sonuga in 1909, Oba Joel Adeboye becomes Orimolusi — the first formally educated king in Ijebu-Igbo's history. A Town Planning Authority follows in 1948.",
    people: ["Oba Joel Adeboye"],
    image: { src: "/images/hero/oba-adeboye-640.webp", alt: "Late Oba Joel Adeboye, Orimolusi of Ijebu-Igbo 1947–1955", position: "50% 20%" },
    link: { to: "/royal/orimolusi/adeboye", label: "Read his profile" },
  },
  {
    id: "markets-1949",
    era: "The Adeboye Era",
    date: "1949",
    title: "Molusi College and the new markets",
    description:
      "Molusi College, the town's first secondary school, is founded. The ORO groves that divided the five districts are cleared and converted into the Obada and Ojowo/Atikori markets.",
    towns: ["oke-sopen", "ojowo", "atikori"],
    image: { src: "/images/oke-sopen/molusi-college.webp", alt: "The gate of Molusi College, Ijebu-Igbo" },
  },
  {
    id: "agemo-1951",
    era: "The Adeboye Era",
    date: "1950 – 1952",
    title: "Crown recovered, Agemo revived",
    description:
      "The beaded crown is recovered (1950), the Apoje Farm Project launched, a Leper Settlement established and the annual Agemo festival revived (1951), and a modern Post Office built (1952).",
    image: { src: "/images/atikori/leper-colony-atikori-building.webp", alt: "A building of the leper colony, Atikori" },
  },
  {
    id: "idc-1955",
    era: "The Adeboye Era",
    date: "1955",
    title: "Chairman of the Ijebu Divisional Council",
    description:
      "Oba Joel Adeboye is elected the first Chairman of the Ijebu Divisional Council and brings electricity to Ijebu-Igbo. On 21 September 1955, returning from the London Cocoa Alliance Conference, he dies in the BOAC Argonaut crash at Idris Airport, Tripoli.",
    people: ["Oba Joel Adeboye"],
    link: { to: "/royal/orimolusi/adeboye", label: "His legacy" },
  },
  {
    id: "independence",
    era: "Modern Era",
    date: "1960 – 1994",
    title: "Headquarters of Ijebu-North",
    description:
      "Ijebu-Igbo becomes headquarters of Ijebu-North Local Government Area, its towns and Council of Obas taking shape as the kingdom grows.",
    image: { src: "/images/oke-sopen/ijebu-north-secretariat.webp", alt: "Ijebu North Local Government Secretariat" },
  },
  {
    id: "vacant",
    era: "Modern Era",
    date: "1994 – 2022",
    title: "Twenty-eight years without an Orimolusi",
    description:
      "The paramount stool at Oke-Tako stands vacant for nearly three decades, while the Town Obas continue to govern their own towns.",
  },
  {
    id: "japara-1997",
    era: "Modern Era",
    date: "15 February 1997",
    title: "Odujobi crowned Oba of Japara",
    description:
      "Chief M. K. Odujobi of Kileyo Quarters is crowned Oba by the Awujale, Oba (Dr.) Sikiru Kayode Adetona (Ogbagba II).",
    people: ["M. K. Odujobi"],
    towns: ["japara"],
  },
  {
    id: "sopenlukale-2003",
    era: "Modern Era",
    date: "19 May 2003",
    title: "The Sopenlukale enthroned",
    description:
      "Oba (Dr.) M. A. Yusuf is enthroned as the Sopenlukale of Oke-Sopen and serves as acting Chairman of the Ijebu-Igbo Council of Obas until February 2022. In 2006 he re-establishes the Regberegbes of Ojude Oba Ijebu-Igbo.",
    people: ["Oba (Dr.) M. A. Yusuf"],
    towns: ["oke-sopen"],
    image: { src: "/images/oke-sopen/oba-sopenlukale-mufutau-adesesan-yusuf.webp", alt: "Oba (Dr.) M. A. Yusuf, the Sopenlukale of Oke-Sopen", position: "50% 20%" },
    link: { to: "/royal/obas/sopenlukale", label: "Profile of the Sopenlukale" },
  },
  {
    id: "olokine-2019",
    era: "Modern Era",
    date: "24 May 2019",
    title: "A new Olokine of Ojowo",
    description: "Oba Abdulrasheed Abayomi Banjo, PhD, Akereburu, Orilonise I, begins his reign as the Olokine of Ojowo.",
    people: ["Oba Abdulrasheed Abayomi Banjo"],
    towns: ["ojowo"],
    link: { to: "/royal/obas/olokine", label: "Profile of the Olokine" },
  },
  {
    id: "orimolusi-2022",
    era: "Present Day",
    date: "February 2022",
    title: "The Orimolusi throne is filled once more",
    description:
      "Oba Lawrence Jaiyeoba Adedeji Adebajo, Ojuromi VI, is installed as Orimolusi of Ijebu-Igbo, ending twenty-eight years of vacancy.",
    people: ["Oba Lawrence Jaiyeoba Adebajo"],
    image: { src: "/images/hero/orimolusi-portrait-800.webp", alt: "Oba Lawrence Jaiyeoba Adebajo, the reigning Orimolusi of Ijebu-Igbo", position: "50% 15%" },
    link: { to: "/royal/orimolusi/jaiyeoba-adebajo", label: "Profile of the Orimolusi" },
  },
  {
    id: "seven-obas",
    era: "Present Day",
    date: "Since 2022",
    title: "Seven Town Obas",
    description:
      "Imope-Ijebu and Aparaki, long led by Olori-Ilu, are recognised as Ijebu-Igbo's newest Town Obaships — bringing the Town Obas under the Orimolusi to seven.",
    towns: ["imope-ijebu", "aparaki"],
    image: { src: "/images/ijebu-igbo-council-of-obas.webp", alt: "The Ijebu-Igbo Council of Obas" },
    link: { to: "/royal/obas", label: "Meet the Obas" },
  },
  {
    id: "ojude-oba-2026",
    era: "Present Day",
    date: "2026",
    title: "Ojude Oba Orimolusi 2026",
    description:
      "The Orimolusi presides over Ojude Oba Orimolusi 2026, where Egbe Bobagunwa Asiwaju Orimolu present the Kabiyesi with a horse.",
    people: ["Oba Lawrence Jaiyeoba Adebajo"],
  },
];
