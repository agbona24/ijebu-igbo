import {
  BookOpenCheck, CalendarDays, Camera, FileText, HandHeart, Handshake, Mic,
  ScrollText, Store, UserRound, Users, Utensils, type LucideIcon,
} from "lucide-react";

/** One field of the guided contribution form. */
export interface Field {
  name: string;
  label: string;
  kind: "text" | "textarea" | "select" | "chips" | "check";
  options?: string[];
  required?: boolean;
  placeholder?: string;
  hint?: string;
  /** Spans both columns */
  wide?: boolean;
}

export interface ContributionType {
  key: string;
  label: string;
  /** Hero title, e.g. "Share an oral history" */
  title: string;
  intro: string;
  icon: LucideIcon;
  backdrop: string;
  /** Prompt shown in the main message box */
  prompt: string;
  messageLabel: string;
  fields: Field[];
  tips: string[];
  /** Shown as one of the five main ways on the picker */
  main?: boolean;
}

export const CONTRIBUTION_TYPES: ContributionType[] = [
  {
    key: "oral-history",
    label: "Oral history",
    title: "Share an oral history",
    intro: "Oriki, family accounts and the stories elders tell. A recording, a transcript or simply what you remember: each one keeps a voice of Ijebu-Igbo in the record.",
    icon: Mic,
    backdrop: "/images/oke-sopen/iledi-osugbo-ibile.webp",
    prompt: "Tell us the story, or a summary of it, as you heard it. Include names, places and roughly when it happened, as far as you know.",
    messageLabel: "The story, in your words",
    main: true,
    fields: [
      { name: "narrator", label: "Who tells it", kind: "text", placeholder: "Name of the elder or storyteller", required: true },
      { name: "relation", label: "Your relationship to them", kind: "text", placeholder: "e.g. grandson, neighbour, researcher" },
      { name: "concerns", label: "What it concerns", kind: "select", options: ["Family or compound history", "Oriki (praise poetry)", "Town or quarter history", "Royal history", "Festival or rite", "Proverbs and sayings", "Other"], required: true },
      { name: "language", label: "Language", kind: "select", options: ["Yoruba", "Ijebu dialect", "English", "A mix"] },
      { name: "format", label: "What you have", kind: "chips", options: ["Audio recording", "Video", "Written transcript", "Notes from memory", "I can arrange an interview"], wide: true },
      { name: "narratorConsent", label: "The storyteller, or their family, agrees to this being shared in the archive.", kind: "check", required: true, wide: true },
    ],
    tips: [
      "Record somewhere quiet; a phone held close is enough.",
      "Ask the storyteller to say their name, town and the date at the start.",
      "Oriki is best kept in the original words; add a translation if you can.",
    ],
  },
  {
    key: "photographs",
    label: "Photographs",
    title: "Submit historical photographs",
    intro: "Family albums, coronations, festivals and buildings that have changed or gone. Tell us what you know of who, where and when.",
    icon: Camera,
    backdrop: "/images/oba-adeboye-2.webp",
    prompt: "Describe the photographs: what they show and anything you know about them.",
    messageLabel: "About the photographs",
    main: true,
    fields: [
      { name: "subject", label: "What they show", kind: "text", placeholder: "e.g. a coronation, a family, a market", required: true },
      { name: "when", label: "Approximate date", kind: "text", placeholder: "e.g. 1950s, around 1972" },
      { name: "where", label: "Place", kind: "text", placeholder: "Town, quarter or building" },
      { name: "people", label: "People pictured, if known", kind: "text" },
      { name: "count", label: "How many photographs", kind: "text", placeholder: "e.g. 1, 12, an album" },
      { name: "holder", label: "Who holds the originals", kind: "text", placeholder: "You, a relative, a palace…" },
    ],
    tips: [
      "Photograph prints flat, in daylight, without flash.",
      "Write anything on the back of the print into your description.",
      "We will reply with how to send the files at full quality.",
    ],
  },
  {
    key: "documents",
    label: "Documents",
    title: "Contribute historical documents",
    intro: "Letters, gazettes, chieftaincy records, programmes and newspaper cuttings that document Ijebu-Igbo's past.",
    icon: FileText,
    backdrop: "/images/atikori/oke-oyinbo-colonial-office.webp",
    prompt: "Summarise what the document says and why it matters.",
    messageLabel: "What the document records",
    main: true,
    fields: [
      { name: "docType", label: "Type of document", kind: "select", options: ["Letter", "Government gazette", "Chieftaincy record", "Programme or brochure", "Newspaper cutting", "Other"], required: true },
      { name: "date", label: "Approximate date", kind: "text" },
      { name: "holder", label: "Who holds it", kind: "text", placeholder: "You, a family, an institution…" },
    ],
    tips: ["Scans or clear photographs of every page help most.", "Do not send originals by post; we will arrange copies."],
  },
  {
    key: "corrections",
    label: "Correction",
    title: "Correct or supplement a record",
    intro: "Spotted an error, a missing name or a date that needs a source? Tell us which page, and what you know.",
    icon: BookOpenCheck,
    backdrop: "/images/hero/aafin-orimolusi-palace-1448.webp",
    prompt: "What should change, and how do you know? Sources help the editors verify quickly.",
    messageLabel: "What should change",
    main: true,
    fields: [
      { name: "record", label: "Page or record", kind: "text", placeholder: "Title or link of the page", required: true, wide: true },
      { name: "source", label: "Your source", kind: "text", placeholder: "A document, a family elder, a publication…", wide: true },
    ],
    tips: ["Quote the line that is wrong, then the correction.", "Name a source the editors can check."],
  },
  {
    key: "support",
    label: "Support",
    title: "Support preservation",
    intro: "Help digitise, translate and catalogue, or connect the archive with families, palaces and institutions holding records.",
    icon: HandHeart,
    backdrop: "/images/oke-sopen/obada-market.webp",
    prompt: "Tell us a little about yourself and the time or skills you can offer.",
    messageLabel: "How you would like to help",
    main: true,
    fields: [
      { name: "help", label: "I can help with", kind: "chips", options: ["Digitising", "Translation", "Cataloguing", "Recording interviews", "Introductions to families or palaces", "Funding"], wide: true },
    ],
    tips: ["Even an hour a month of transcription makes a difference."],
  },
  ...(
    [
      ["food", "Food tradition", "Share a food tradition", Utensils, "The dish, where it is made and who taught it."],
      ["person", "Notable person", "Suggest a notable person", UserRound, "Their name, town, what they are known for, and sources."],
      ["business", "Business listing", "List a business", Store, "Name, town and address, what it does, and confirmation that the owner consents to the listing."],
      ["contributor", "Become a contributor", "Become a contributor", Users, "Your town, what you can help with and how you would like to be credited."],
      ["event", "Event", "Submit an event", CalendarDays, "Its name, date, place, organiser and a contact."],
      ["partner", "Partnership", "Partner with the archive", Handshake, "Who you are and what you propose."],
      ["story", "Story", "Share a story", ScrollText, "What it is about, who it concerns and where it comes from."],
    ] as const
  ).map(([key, label, title, icon, prompt]) => ({
    key,
    label,
    title,
    intro: "This archive grows through the people who know Ijebu-Igbo best. Every submission is reviewed by the editors before it is published.",
    icon,
    backdrop: "/images/places/ijebu-igbo-arch-sunset-1200.webp",
    prompt,
    messageLabel: "Your submission",
    fields: [],
    tips: ["Include sources or someone the editors can contact to confirm."],
  })),
];

export const findType = (key: string) => CONTRIBUTION_TYPES.find((t) => t.key === key);
