/**
 * PEOPLE OF IJEBU-IGBO: the directory.
 *
 * Every entry is built from records already published on this site (the town
 * pages, the royal profiles and Heritage Library articles), and each one
 * cites those sources. Nothing here adds a biography, office or date that the
 * site does not already hold. New people are added through the contribution
 * flow, using the fields in /people-template.csv.
 */

import { TOWNS } from "@/data/towns";
import { JAPARA_PALACE_CHIEFS, JAPARA_PROFILES } from "@/data/profiles";
import { kings } from "@/data/kings";

export const PEOPLE_CATEGORIES = [
  { key: "heroes", label: "Heroes & Legends", note: "Founders, pioneers and those whose legacies shaped the kingdom" },
  { key: "political-leaders", label: "Political Leaders", note: "Leaders in party and public life" },
  { key: "politicians", label: "Past & Present Politicians", note: "Public service records, kept factual and non-partisan" },
  { key: "public-office-holders", label: "Public Office Holders", note: "Legislators, commissioners, chairmen, councillors, appointees" },
  { key: "traditional-rulers", label: "Traditional Rulers", note: "The Orimolusi, Town Obas and past rulers" },
  { key: "royal-families", label: "Royal Families & Chiefs", note: "Chiefs, Oloris and royal lineages" },
  { key: "entrepreneurs", label: "Business Leaders & Entrepreneurs", note: "Founders and builders of enterprise" },
  { key: "academics", label: "Academics & Scholars", note: "Professors, researchers and scholars" },
  { key: "professionals", label: "Professionals", note: "Engineers, technologists, doctors, lawyers" },
  { key: "educationists", label: "Educationists", note: "Teachers and builders of schools" },
  { key: "religious-leaders", label: "Religious Leaders", note: "Clergy, imams and traditional priests" },
  { key: "philanthropists", label: "Philanthropists", note: "Givers to the community" },
  { key: "entertainers", label: "Entertainers & Artists", note: "Musicians, actors, artists and performers" },
  { key: "sports", label: "Athletes & Sports", note: "Sports personalities and teams" },
  { key: "community-leaders", label: "Community Leaders", note: "Leaders of quarters, clubs and associations" },
  { key: "women-of-impact", label: "Women of Impact", note: "Women who have shaped the towns" },
  { key: "youth-achievers", label: "Youth Achievers", note: "The next generation" },
  { key: "diaspora", label: "Ijebu-Igbo Diaspora", note: "Sons and daughters abroad" },
] as const;

export type PeopleCategory = (typeof PEOPLE_CATEGORIES)[number]["key"];

export interface Source {
  label: string;
  to: string;
}

export interface Person {
  slug: string;
  name: string;
  /** The line under the name, e.g. "Baba Oba of Japara". */
  role: string;
  categories: PeopleCategory[];
  town: string;
  /** Where the canonical profile lives, when it is not the directory page (e.g. royal profiles). */
  canonical?: string;
  photo?: string;
  photoPosition?: string;
  /** Only dates the site already documents. */
  dates?: string;
  summary: string;
  biography?: string[];
  contributions?: string[];
  legacy?: string;
  sources: Source[];
  related?: string[];
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const japara = (name: string) => JAPARA_PROFILES.find((p) => p.name.includes(name));

/* ── Traditional rulers, from the royal records ─────────────────────── */

const orimolusi = kings.find((k) => k.slug === "jaiyeoba-adebajo");
const adeboye = kings.find((k) => k.slug === "adeboye");

const RULERS: Person[] = [
  ...(orimolusi
    ? [
        {
          slug: "oba-lawrence-jaiyeoba-adebajo",
          name: orimolusi.name,
          role: "The Orimolusi of Ijebu-Igbo",
          categories: ["traditional-rulers"] as PeopleCategory[],
          town: "Ijebu-Igbo",
          canonical: `/royal/orimolusi/${orimolusi.slug}`,
          photo: "/images/hero/orimolusi-portrait-800.webp",
          photoPosition: "50% 15%",
          dates: "Reigning since 2022",
          summary: orimolusi.biography[0],
          sources: [
            { label: "Royal profile", to: `/royal/orimolusi/${orimolusi.slug}` },
            { label: "Profile: the reigning Orimolusi", to: "/library/current-orimolusi-oba-jaiyeoba-profile" },
          ],
        },
      ]
    : []),
  ...(adeboye
    ? [
        {
          slug: "oba-joel-adeboye",
          name: adeboye.name,
          role: "Orimolusi of Ijebu-Igbo, 1947–1955",
          categories: ["traditional-rulers", "heroes"] as PeopleCategory[],
          town: "Ijebu-Igbo",
          canonical: `/royal/orimolusi/${adeboye.slug}`,
          photo: adeboye.photo,
          photoPosition: "50% 15%",
          dates: "Reigned 1947–1955",
          summary: adeboye.subtitle ?? adeboye.biography[0],
          sources: [
            { label: "Royal profile", to: `/royal/orimolusi/${adeboye.slug}` },
            { label: "Past rulers of the Orimolusi throne", to: "/library/past-orimolusi-kings-history" },
          ],
        },
      ]
    : []),
  ...TOWNS.map((t) => ({
    slug: slugify(t.oba.shortName),
    name: t.oba.shortName,
    role: `The ${t.oba.title} of ${t.name}`,
    categories: ["traditional-rulers"] as PeopleCategory[],
    town: t.name,
    canonical: `/royal/obas/${t.oba.slug}`,
    photo: t.oba.portrait,
    photoPosition: t.oba.portraitPosition,
    summary: t.oba.intro,
    sources: [
      { label: "Royal profile", to: `/royal/obas/${t.oba.slug}` },
      { label: `${t.name} town page`, to: t.slug },
    ],
  })),
];

/* ── Founders, from the Heritage Library ───────────────────────────── */

const FOUNDERS: Person[] = [
  {
    slug: "ogunelegi",
    name: "Ogunelegi",
    role: "Hunter from Ile-Ife, remembered as a co-founder of Ijebu-Igbo",
    categories: ["heroes"],
    town: "Ijebu-Igbo",
    summary: "A hunter's chance friendship in Ijebu-Ode set in motion the founding of Ijebu-Igbo's seven towns.",
    legacy: "Remembered in oral history, with Princess Sopenlukale, as a founder of the kingdom.",
    sources: [
      { label: "Ogunelegi: the Ile-Ife hunter who co-founded Ijebu-Igbo", to: "/library/who-was-ogunelegi" },
      { label: "Ugbo Marun-un: the five hunting camps", to: "/library/ugbo-marun-un-five-hunting-camps" },
    ],
    related: ["princess-sopenlukale"],
  },
  {
    slug: "princess-sopenlukale",
    name: "Princess Sopenlukale",
    role: "Trader-princess remembered as the founder of Oke-Sopen",
    categories: ["heroes", "women-of-impact"],
    town: "Oke-Sopen",
    summary: "Long before Oke-Sopen had an Oba, it had a princess: a powerful cloth trader whose name the town still carries.",
    legacy: "Oke-Sopen and the title of its Oba, the Sopenlukale, carry her name.",
    sources: [
      { label: "Who was Princess Sopenlukale?", to: "/library/who-was-princess-sopenlukale" },
      { label: "Women in Ijebu-Igbo's traditional leadership", to: "/library/women-in-ijebu-igbo-traditional-leadership" },
    ],
    related: ["ogunelegi"],
  },
];

/* ── Chiefs and notable people, from the Japara town page ──────────── */

const ogunyeProf = JAPARA_PALACE_CHIEFS.find((c) => c.name.includes("Ayodele Francis Ogunye"));
const rowaiye = JAPARA_PALACE_CHIEFS.find((c) => c.name.includes("Rowaiye"));
const fasanya = japara("Fasanya");
const dayo = japara("Ademola Adewumi Dayo");
const oni = japara("Oni");

const JAPARA_SOURCES: Source[] = [{ label: "Japara town page", to: "/towns/japara" }];

const NOTABLE: Person[] = [
  ...(ogunyeProf
    ? [
        {
          slug: "ayodele-francis-ogunye",
          name: ogunyeProf.name,
          role: ogunyeProf.title,
          categories: ["academics", "royal-families"] as PeopleCategory[],
          town: "Japara",
          photo: ogunyeProf.photo,
          summary:
            "Professor A. F. Ogunye is recorded as the second person from the whole of Ijebu-Igbo to earn a PhD, and the town's second Professor.",
          contributions: ["Renovation of a classroom block in Japara, as an alumnus."],
          sources: [{ label: "Notable people from Ijebu-Igbo", to: "/library/notable-people-from-ijebu-igbo" }, ...JAPARA_SOURCES],
        },
      ]
    : []),
  {
    slug: "bayo-dayo",
    name: "Chief Engr. Bayo Dayo",
    role: "Akogun of Japara",
    categories: ["political-leaders", "politicians", "royal-families"],
    town: "Japara",
    summary: "Recorded as having gone on to chair the Ogun State chapter of the Peoples Democratic Party.",
    sources: [{ label: "Notable people from Ijebu-Igbo", to: "/library/notable-people-from-ijebu-igbo" }, ...JAPARA_SOURCES],
    related: ["ademola-adewumi-dayo"],
  },
  ...(rowaiye
    ? [
        {
          slug: "babatunde-babatomiwa-rowaiye",
          name: rowaiye.name,
          role: rowaiye.title,
          categories: ["royal-families", "community-leaders"] as PeopleCategory[],
          town: "Japara",
          photo: rowaiye.photo,
          summary: `${rowaiye.title}.`,
          contributions: ["Commissioning of a radio station in Japara, Row Radio."],
          sources: JAPARA_SOURCES,
        },
      ]
    : []),
  ...[fasanya, dayo, oni]
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((p) => ({
      slug: slugify(p.name.replace(/^(Otunba|Chief)\s+/, "")),
      name: p.name,
      role: p.title,
      categories: (
        p === dayo ? ["royal-families", "professionals", "diaspora"] : p === fasanya ? ["royal-families", "entrepreneurs", "diaspora"] : ["royal-families", "entrepreneurs", "community-leaders"]
      ) as PeopleCategory[],
      town: "Japara",
      photo: p.photo,
      summary: p.bio[0],
      biography: p.bio,
      sources: JAPARA_SOURCES,
      related: p === dayo ? ["bayo-dayo"] : undefined,
    })),
  {
    slug: "olori-yemisi-solaja",
    name: "Olori Yemisi Solaja",
    role: "Olori of the Keegbo of Atikori",
    categories: ["royal-families", "women-of-impact"],
    town: "Atikori",
    photo: "/images/atikori/olori-yemisi-solaja.webp",
    photoPosition: "50% 20%",
    summary: "Wife of the Keegbo of Atikori, Oba Ibitoye Solaja, a role that carries its own ceremonial and community responsibilities.",
    sources: [
      { label: "Women in Ijebu-Igbo's traditional leadership", to: "/library/women-in-ijebu-igbo-traditional-leadership" },
      { label: "Atikori town page", to: "/towns/atikori" },
    ],
  },
];

export const PEOPLE: Person[] = [...RULERS, ...FOUNDERS, ...NOTABLE];

export const findPerson = (slug: string) => PEOPLE.find((p) => p.slug === slug);
export const personHref = (p: Person) => p.canonical ?? `/people/profile/${p.slug}`;
export const categoryLabel = (key: string) => PEOPLE_CATEGORIES.find((c) => c.key === key)?.label ?? key;

/** The fields asked for when someone is added (also in public/people-template.csv). */
export const PERSON_FIELDS = [
  "Full name and titles",
  "Town and quarter",
  "Categories (e.g. Academics, Public Office Holders)",
  "Dates (born, died, offices held), only if documented",
  "Biography: background, family roots, education, journey",
  "Career and contributions, including to Ijebu-Igbo",
  "Awards and recognitions",
  "Legacy",
  "Photograph and who holds its rights",
  "Sources: documents, publications or people who can confirm",
  "Consent (for living people) to be listed",
];
