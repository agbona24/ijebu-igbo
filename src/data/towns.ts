/**
 * The seven towns of Ijebu-Igbo and their Town Obas.
 *
 * Every name, title and sentence here is taken from records that already exist
 * elsewhere on this site (the town pages, RulingHierarchy and the Heritage
 * Library). Where a record is not yet documented the field is left empty and
 * the UI invites contributions instead of inventing content.
 */

import { JAPARA_PROFILES } from "@/data/profiles";

/** Zoom crop: scale the image from `origin` so printed banners fall outside the frame. */
export interface Crop {
  scale: number;
  origin: string;
}

export interface PastRuler {
  no: number;
  title: string;
  name: string;
  years: string;
  house?: string;
  note?: string;
  current?: boolean;
}

export interface TownOba {
  /** URL slug for /obas/:slug */
  slug: string;
  /** Royal title, e.g. "Sopenlukale" */
  title: string;
  /** Full styled name as recorded by the town */
  fullName: string;
  /** Short display name */
  shortName: string;
  portrait: string;
  /** CSS object-position for consistent portrait crops */
  portraitPosition?: string;
  /** Zoom used to crop printed captions off poster-style portraits */
  portraitCrop?: Crop;
  /** Recorded consort, if documented */
  olori?: { name: string; photo: string };
  /** One-paragraph introduction */
  intro: string;
  /** Longer biography, only where documented */
  biography?: string[];
  /** Documented milestones of the reign */
  milestones?: { year: string; event: string }[];
  /** Past holders of the stool, where documented */
  pastRulers?: PastRuler[];
}

export interface Town {
  slug: string;          // route, e.g. "/towns/oke-sopen"
  key: string;           // short id
  name: string;
  numeral: string;
  /** One-line description */
  tagline: string;
  /** Short historical introduction */
  history: string;
  /** The traditional institution of the town */
  institution: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  imageCrop?: Crop;
  /** Count of Baales recorded under the town, if documented */
  baales?: number;
  oba: TownOba;
}

export const TOWNS: Town[] = [
  {
    slug: "/towns/oke-sopen",
    key: "oke-sopen",
    name: "Oke-Sopen",
    numeral: "I",
    tagline: "Home of Oke-Tako, the only seat of the Orimolusi.",
    history:
      "Founded around the 15th century by Princess Sopenlukale and Ogunelegi, Oke-Sopen is the only town in Ijebu-Igbo with two Iledi Osugbo Ibile, at Ibido and Odosentalu, and its Sopenlukale is Regent whenever the Orimolusi's throne falls vacant.",
    institution: "The Sopenlukale of Oke-Sopen",
    image: "/images/oke-sopen/royal-archway-oba-sopenlukale.webp",
    imageAlt: "The royal archway of the Sopenlukale on a street in Oke-Sopen, Ijebu-Igbo",
    baales: 31,
    oba: {
      slug: "sopenlukale",
      title: "Sopenlukale",
      fullName: "His Royal Highness Oba (Dr.) Mufutau Adesesan Yusuf, Erinkitola I",
      shortName: "Oba (Dr.) M. A. Yusuf",
      portrait: "/images/oke-sopen/oba-sopenlukale-mufutau-adesesan-yusuf.webp",
      portraitPosition: "50% 20%",
      intro:
        "Enthroned as the Sopenlukale of Oke-Sopen on 19 May 2003, Kabiyesi Oba (Dr.) M. A. Yusuf attained First Class Oba status in 2019 and served as acting Chairman of the Ijebu-Igbo Council of Obas from 2003 to February 2022. The Sopenlukale is Head of the Ruling Council and Regent of Ijebu-Igbo whenever the Orimolusi's throne falls vacant.",
      biography: [
        "Kabiyesi Oba (Dr.) M. A. Yusuf, Erinkitola I, the Sopenlukale of Oke-Sopen, Ijebu-Igbo, was born in 1960 into the family of the late Prince Abeeb Tiriba Yusuf Erinki of the Ikupakude royal dynasty, through his paternal lineage of Osifunren/Osilamade of Itowo, Oke-Sopen, and a famous Onipo family of Agbole-Olowu, a descendant of the Awoyelu ruling class in Oke-Tako. His mother was Hajia Falilat Yusuf (née Koleti Sanni) of Oriwu Quarter, Atikori, Ijebu-Igbo.",
        "He attended St. James Anglican Primary School, Atikori, and St. Peter's Anglican Primary School, Iwopin, Ijebu Waterside (1968–1974), before proceeding to Local Authority Modern School, Oke-Agbo, where he obtained his Modern School Certificate in 1978. He went on to Ago-Iwoye Secondary School for his West African School Certificate in 1981, then Ramat Polytechnic, Maiduguri, for a National Diploma in Business Administration, and the Institute of Secretarial Studies for an RSA Stage 2 Certificate in Typing and Shorthand. He holds a Bachelor's degree in Human Resource Management from ESTAM University, Cotonou, Republic of Benin, and an honorary doctorate from Pilgrims Theological Seminary, Abia State — an affiliate of Emmanuel University, North Carolina, USA — awarded in 2005 for his religious and humanitarian service.",
        "In recognition of his work preserving Ijebu-Igbo's traditions and culture, he was made a Fellow of the Nigeria Academy for Arts and Culture (FAAC) in January 2016, and received a second honorary doctorate from ESEP-LE Berger University, Cotonou, in March 2021. He also holds fellowships from the Institute of Criminology and Penology (FICP), the Chartered Institute of Management and Leadership USA (FCIML), and the International Professional Managers Association UK (FCIPM), alongside professional certificates from the London School of Business Administration and Alison CPD Certification Service, USA.",
        "A businessman from his earliest years, Oba Yusuf started out as a butcher and cow dealer at Obada Market before moving into fish trading alongside his mother, a Globe Fish distributor for the whole of Ijebuland — a trade that earned him the nickname \"Mufu Eja\" (Eja City). He later worked at Keegbo High School, Atikori (1982–83), and as a typist and confidential secretary at M. A. Adeoti & Associates, Ibadan (1984–85). Today he is a timber contractor and Director of Iderade Sawmill, Gberigbe, Ikorodu; Chairman of Ababa Tiriba Nig. Enterprises and Mufty Farms; CEO of Mufty Autos, a subsidiary of Mufty Royal Company Ltd, Newark, New Jersey, USA; and Chairman of M'Royale Events Centre and CEO of De-Royale Hall, Ijebu-Igbo.",
        "Kabiyesi Oba (Dr.) M. A. Yusuf was enthroned as the Sopenlukale of Oke-Sopen on 19 May 2003 as a Third Class Oba, was promoted to Second Class in 2006, and attained First Class Oba status in 2019 by Ogun State Government gazette. In 2019 he was a special guest of King Salman bin Abdulaziz Al Saud, custodian of the two Holy Mosques, for his third Hajj — a rare honour in Ogun State shared only with the Awujale of Ijebu-Ode, Oba (Dr.) S. K. Adetona, since 1976. He served as acting Chairman of the Ijebu-Igbo Council of Obas from 2003 to February 2022, and has been Secretary of the Ijebu North Council of Obas for twenty years. He is a member of the Ijebu Traditional Council and the Ogun State Council of Obas, Vice-Chairman of the H.R.M Heritage Forum (Ogun State) and the Yoruba Obas Forum (Ogun State Chapter), and Chairman of Ijebu Obas for Good Governance.",
        "Kabiyesi Sopenlukale resuscitated and re-established the Regberegbes of Ojude Oba Ijebu-Igbo in 2006, founding three — Egbe Bobagunte, Egbe Gbobanniyi and Egbe Jagunmolu. A lover of peace and a keen footballer and goalkeeper in his younger years, he is happily married and blessed with children and grandchildren at home and abroad.",
      ],
      milestones: [
        { year: "1960", event: "Born into the Ikupakude royal dynasty, Itowo, Oke-Sopen" },
        { year: "2003", event: "Enthroned as the Sopenlukale of Oke-Sopen on 19 May, as a Third Class Oba" },
        { year: "2003–2022", event: "Acting Chairman of the Ijebu-Igbo Council of Obas" },
        { year: "2006", event: "Promoted to Second Class Oba; re-established the Regberegbes of Ojude Oba Ijebu-Igbo" },
        { year: "2016", event: "Fellow of the Nigeria Academy for Arts and Culture (FAAC)" },
        { year: "2019", event: "Attained First Class Oba status by Ogun State Government gazette" },
      ],
      pastRulers: [
        { no: 1, title: "Bale", name: "Seriki Ogunsegun", house: "Igbaire / Odobotu", years: "1886 – 1899" },
        { no: 2, title: "Bale", name: "Okusote", house: "Igbaire / Odobotu", years: "1899 – 1907" },
        { no: 3, title: "Bale", name: "Osofisan Alewenla", house: "Agbole-Olowu / Ibido", years: "1907 – 1912" },
        { no: 4, title: "Bale", name: "Fowora Ogiridigbamu", house: "Agbole-Olowu", years: "1912 – 1924" },
        { no: 5, title: "Bale", name: "Shitu Ologben", house: "Agbole-Olowu / Aleke", years: "1924 – 1929" },
        { no: 6, title: "Bale", name: "Akinbambo", house: "Igbaire / Odobotu", years: "Feb – Dec 1929" },
        { no: 7, title: "Bale", name: "Gbadamosi Kone", house: "Odorasonyin", years: "1930 – 1954" },
        { no: 8, title: "Olori-Ilu", name: "Olubajo", house: "Itowo / Idode", years: "1961 – 1964" },
        { no: 9, title: "Olori-Ilu", name: "Senjobi", house: "Agbole-Olowu", years: "1967 – 1980" },
        { no: 10, title: "Olori-Ilu", name: "Amos Ogunbanjo", house: "Igbaire / Odobotu", years: "1980 – 1987" },
        { no: 11, title: "H.R.H Oba", name: "S. O. Adeleye, MON", house: "Odorasonyin", years: "1991 – 1998" },
        { no: 12, title: "H.R.H Oba (Dr.)", name: "Alhaji M. A. Yusuf", house: "Itowo / Idode", years: "2003 – Present", current: true },
      ],
    },
  },
  {
    slug: "/towns/ojowo",
    key: "ojowo",
    name: "Ojowo",
    numeral: "II",
    tagline: "The most westerly town — “the place at which the sun sets.”",
    history:
      "First settled by hunters from Ile-Ife and later Ijebu-Ode, Ojowo comprises forty-two quarters (itun) grouped into Etitale, Aledo, Emutebu and Eyenbu. Its head evolved from Baale to Oloritun, Olojowo and, presently, Olokine.",
    institution: "The Olokine of Ojowo",
    image: "/images/ojowo/oba-olokine-abdulrasheed-banjo.webp",
    imageAlt: "HRH Oba Abdulrasheed Abayomi Banjo, the Olokine of Ojowo, in royal regalia",
    imagePosition: "50% 18%",
    imageCrop: { scale: 1.22, origin: "50% 8%" },
    baales: 30,
    oba: {
      slug: "olokine",
      title: "Olokine",
      fullName: "His Royal Highness Oba Abdulrasheed Abayomi Banjo, PhD — Akereburu, Orilonise I",
      shortName: "Oba Abdulrasheed Abayomi Banjo, PhD",
      portrait: "/images/ojowo/oba-olokine-abdulrasheed-banjo.webp",
      portraitPosition: "50% 18%",
      portraitCrop: { scale: 1.22, origin: "50% 8%" },
      olori: {
        name: "Her Royal Highness Olori Oluyinka Banjo, FISLT — The Olori Olokine of Ojowo",
        photo: "/images/ojowo/olori-olokine-ojowo.webp",
      },
      intro:
        "Oba Abdulrasheed Abayomi Banjo, PhD, Akereburu, Orilonise I, has reigned as the Olokine of Ojowo since 24 May 2019 — the tenth recorded head of Ojowo since the first Baale in 1896.",
      pastRulers: [
        { no: 1, title: "Baale", name: "Mootubo Lofi", years: "1896 – 1924" },
        { no: 2, title: "Baale", name: "Oyebola Otegbade (Alajiga)", years: "1924 – 1935" },
        { no: 3, title: "Baale", name: "Daniel Osigbesan", years: "1935 – 1937" },
        { no: 4, title: "Baale", name: "Abraham Okubanjo", years: "1935 – 1950" },
        { no: 5, title: "Olorilu", name: "Samuel Odukomaiya", years: "1951 – 1967" },
        { no: 6, title: "Olorilu", name: "Samuel Oguntayo", years: "1967 – 1970" },
        { no: 7, title: "Olorilu", name: "S.S Banjo", years: "1970 – 1987" },
        { no: 8, title: "Oba", name: "Adebayo Kuyeba", years: "1987 – 2002", note: "Appointment nullified by appeal court judgement" },
        { no: 9, title: "Oba", name: "David Adetola Odusole", years: "2002 – 2017" },
        { no: 10, title: "Oba", name: "Abdulrasheed Abayomi Banjo, Ph.D", years: "May 24, 2019 – present", current: true },
      ],
    },
  },
  {
    slug: "/towns/atikori",
    key: "atikori",
    name: "Atikori",
    numeral: "III",
    tagline: "Home of the Keegbo, eight Itun agba, and the oldest church in Ijebu-Igbo.",
    history:
      "Atikori borders Ojowo, Japara and Oke-Sopen. It was originally made up of eight Itun agba, whose heads are titled Oloritun agba — and it is these eight Itun agba that produce the Keegbo in rotation.",
    institution: "The Keegbo of Atikori",
    image: "/images/atikori/st-james-church-atikori.webp",
    imageAlt: "St. James Anglican Church, Atikori, Ijebu-Igbo",
    baales: 23,
    oba: {
      slug: "keegbo",
      title: "Keegbo",
      fullName: "His Royal Highness, Alayeluwa Kabiyesi Oba Ibitoye Solaja, JP — The Keegbo of Atikori",
      shortName: "Oba Ibitoye Solaja, JP",
      portrait: "/images/atikori/oba-keegbo-ibitoye-solaja.webp",
      portraitPosition: "50% 22%",
      portraitCrop: { scale: 1.2, origin: "50% 10%" },
      olori: {
        name: "Her Royal Highness Olori Yemisi Solaja — The Olori Keegbo of Atikori",
        photo: "/images/atikori/olori-yemisi-solaja.webp",
      },
      intro:
        "Alayeluwa Kabiyesi Oba Ibitoye Solaja, JP, is the Keegbo of Atikori — the ruling Oba produced in rotation by Atikori's eight Itun agba: Bogije, Oriwu, Igodo, Oke Moje, Etitale, Oridan, Aboyin and Itun Tapa.",
    },
  },
  {
    slug: "/towns/oke-agbo",
    key: "oke-agbo",
    name: "Oke-Agbo",
    numeral: "IV",
    tagline: "Where the Arigbo birds kept time for Princess Bejeroku.",
    history:
      "Princess Bejeroku joined the founders later and settled where the Arigbo (Agbigbo) birds served as timekeepers — today's Oke-Agbo, one of the “Ugbo Marun-un” five founding settlements. A network of Baales administers its villages.",
    institution: "The Bejeroku of Oke-Agbo",
    image: "/images/oke-agbo/oba-bejeroku-stephen-adekoya.webp",
    imageAlt: "HRH Oba Stephen Adekoya, the Bejeroku of Oke-Agbo",
    imagePosition: "50% 15%",
    imageCrop: { scale: 1.2, origin: "50% 5%" },
    baales: 46,
    oba: {
      slug: "bejeroku",
      title: "Bejeroku",
      fullName: "His Royal Highness Oba Stephen Adekoya, The Bejeroku of Oke-Agbo",
      shortName: "Oba Stephen Adekoya",
      portrait: "/images/oke-agbo/oba-bejeroku-stephen-adekoya.webp",
      portraitPosition: "50% 15%",
      portraitCrop: { scale: 1.2, origin: "50% 5%" },
      intro:
        "His Royal Highness Oba Stephen Adekoya holds the title Bejeroku of Oke-Agbo, under whom forty-six Baales administer Oke-Agbo's villages and communities.",
    },
  },
  {
    slug: "/towns/japara",
    key: "japara",
    name: "Japara",
    numeral: "V",
    tagline: "First settled at Abata, among the Jampara trees.",
    history:
      "Abijaparako, a brother of Ogunelegi and Laporu from Ife-Owodaiye, first settled at Abata among the Jampara trees before moving to present-day Japara — land conceded by Ojowo elders after his hunters repelled Egba attacks.",
    institution: "The Abijaparako of Japara",
    image: "/images/japara/oba-abijaparako-aderemi-adewale-ogunye.webp",
    imageAlt: "HRH Oba Aderemi Adewale Ogunye, the Abijaparako of Japara",
    imagePosition: "50% 12%",
    imageCrop: { scale: 1.32, origin: "50% 18%" },
    baales: 32,
    oba: {
      slug: "abijaparako",
      title: "Abijaparako",
      fullName:
        "His Royal Highness, Alayeluwa Oba Aderemi Adewale Ogunye (JP), Ilufemiloye — The Abijaparako of Japara (Kotolori-Ojuule I)",
      shortName: "Oba Aderemi Adewale Ogunye, JP",
      portrait: "/images/japara/oba-abijaparako-aderemi-adewale-ogunye.webp",
      portraitPosition: "50% 12%",
      portraitCrop: { scale: 1.32, origin: "50% 18%" },
      intro:
        "Oba Aderemi Adewale Ogunye, Ilufemiloye, Kotolori-Ojuule I, was installed as the Abijaparako of Japara after the stool had remained vacant from 2003.",
      biography: JAPARA_PROFILES[0].bio,
      pastRulers: [
        { no: 1, title: "Chief", name: "Otesile", note: "Lawusi Family, Lawusi Quarters", years: "1909" },
        { no: 2, title: "Chief", name: "E. O. Oduyemi", note: "Kileyo Quarters — brought Christianity to Japara via St. Luke's (Ang) Church", years: "1929" },
        { no: 3, title: "Chief", name: "A. Onateluwo", note: "Lawusi Quarters", years: "1954" },
        { no: 4, title: "Chief", name: "M. K. Odujobi", note: "Kileyo Quarters — crowned Oba on 15 February 1997 by the Awujale, His Royal Majesty Oba (Dr.) Sikiru Kayode Adetona (Ogbagba II)", years: "1983 – Aug. 2003" },
        { no: 5, title: "HRH Oba", name: "Aderemi Adewale Ogunye", note: "Ilufemiloye, Kotolori-Ojuule I — installed after the stool remained vacant from 2003", years: "Present", current: true },
      ],
    },
  },
  {
    slug: "/towns/imope-ijebu",
    key: "imope-ijebu",
    name: "Imope-Ijebu",
    numeral: "VI",
    tagline: "Elevated from Olori-Ilu to full Obaship.",
    history:
      "For a long period Imope-Ijebu was led by an Olori-Ilu rather than a crowned Oba. It has since been elevated to full Obaship, joining the Council of Obas as one of the newest Town Obaships.",
    institution: "The Onimope of Imope-Ijebu",
    image: "/images/imope-ijebu/oba-onimope-tajudeen-omotayo.webp",
    imageAlt: "HRH Oba Tajudeen Kolawole Ibirogbo Adesujibomi Omotayo, the Onimope of Imope-Ijebu",
    imagePosition: "50% 22%",
    imageCrop: { scale: 1.55, origin: "50% 22%" },
    oba: {
      slug: "onimope",
      title: "Onimope",
      fullName:
        "His Royal Highness, Alaiyeluwa Oba Tajudeen Kolawole Ibirogbo Adesujibomi Omotayo — The Onimope of Imope-Ijebu",
      shortName: "Oba Tajudeen Kolawole Omotayo",
      portrait: "/images/imope-ijebu/oba-onimope-tajudeen-omotayo.webp",
      portraitPosition: "50% 22%",
      portraitCrop: { scale: 1.55, origin: "50% 22%" },
      intro:
        "His Royal Highness Oba Tajudeen Kolawole Ibirogbo Adesujibomi Omotayo is the Onimope of Imope-Ijebu, which was led by an Olori-Ilu for a long period before its elevation to Obaship.",
    },
  },
  {
    slug: "/towns/aparaki",
    key: "aparaki",
    name: "Aparaki",
    numeral: "VII",
    tagline: "One of Ijebu-Igbo's two newest Town Obaships.",
    history:
      "Like Imope-Ijebu, Aparaki was formerly led by an Olori-Ilu before being elevated to Obaship — bringing the Town Obas under the Orimolusi to seven.",
    institution: "The Alaparaki of Aparaki",
    image: "/images/aparaki/oba-alaparaki-julius-benedict-ogunfowora.webp",
    imageAlt: "HRH Oba Prof. Julius Adeniyi Benedict-Ogunfowora, the Alaparaki of Aparaki",
    imagePosition: "50% 22%",
    imageCrop: { scale: 1.55, origin: "50% 22%" },
    oba: {
      slug: "alaparaki",
      title: "Alaparaki",
      fullName:
        "His Royal Highness Oba Prof. Julius Adeniyi Benedict-Ogunfowora, Rudewoluakannisuru I — The Alaparaki of Aparaki",
      shortName: "Oba Prof. Julius Adeniyi Benedict-Ogunfowora",
      portrait: "/images/aparaki/oba-alaparaki-julius-benedict-ogunfowora.webp",
      portraitPosition: "50% 22%",
      portraitCrop: { scale: 1.55, origin: "50% 22%" },
      intro:
        "His Royal Highness Oba Prof. Julius Adeniyi Benedict-Ogunfowora, Rudewoluakannisuru I, is the Alaparaki of Aparaki, which was formerly led by an Olori-Ilu before its elevation to Obaship.",
    },
  },
];

export const TOWN_OBAS = TOWNS.map((t) => ({ ...t.oba, town: t }));

export function findTownOba(slug: string) {
  return TOWN_OBAS.find((o) => o.slug === slug);
}

/** Satellite towns still led by an Olori-Ilu (from the Council of Obas record). */
export const SATELLITE_TOWNS = ["Agunboye", "Odo-Alamo", "Asigidi"];

/** Total Baales recorded across the five founding towns (31+46+30+23+32). */
export const TOTAL_BAALES = TOWNS.reduce((sum, t) => sum + (t.baales ?? 0), 0);
