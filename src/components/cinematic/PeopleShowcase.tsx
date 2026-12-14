import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PEOPLE, categoryLabel, personHref, type Person } from "@/data/people";
import { Img, Reveal } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

/** Who to feature, in order. Every entry is a sourced record in src/data/people.ts. */
const FEATURED = [
  "oba-joel-adeboye",
  "princess-sopenlukale",
  "ayodele-francis-ogunye",
  "bayo-dayo",
  "olori-yemisi-solaja",
  "adedotun-olukorede-fasanya",
  "babatunde-babatomiwa-rowaiye",
  "ogunelegi",
];

const people = FEATURED.map((s) => PEOPLE.find((p) => p.slug === s)).filter(Boolean) as Person[];

function Portrait({ p, large = false }: { p: Person; large?: boolean }) {
  return (
    <div className={cn("relative overflow-hidden bg-surface", large ? "aspect-[4/5]" : "aspect-[4/5]")}>
      {p.photo ? (
        <Img
          src={p.photo}
          alt={p.name}
          position={p.photoPosition ?? "50% 20%"}
          className="h-full w-full object-cover grayscale-[20%] transition duration-700 group-hover:scale-[1.04] group-hover:grayscale-0"
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-3 bg-[#0b1120] p-6 text-center">
          <span className="font-display text-6xl text-[#D9B25A]" aria-hidden>
            {p.name.replace(/^((Oba|Chief|Engr\.|Otunba|Prof\.|Dr\.|Princess|Olori|Late)\s+)+/, "").charAt(0)}
          </span>
          <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-white/45">Portrait wanted</span>
        </div>
      )}
    </div>
  );
}

/** Section C: an editorial spread of people from the directory, each linking to a sourced profile. */
export default function PeopleShowcase() {
  const [lead, ...rest] = people;
  if (!lead) return null;
  return (
    <section aria-labelledby="people-title" className="section-padding bg-background">
      <div className="container-main">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="label-accent">People who shaped our history</p>
            <h2 id="people-title" className="heading-section">
              Founders, rulers, <em className="text-gold-ink">scholars and builders</em>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lead">Every profile cites where its facts come from. Know someone who belongs here? Suggest them.</p>
            <Link to="/people" className="link-gold mt-4 text-sm text-foreground">
              The people directory <ArrowRight size={14} aria-hidden />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Link to={personHref(lead)} className="group block">
              <Portrait p={lead} large />
              <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-ink">
                {categoryLabel(lead.categories[1] ?? lead.categories[0])} · {lead.town}
              </p>
              <h3 className="mt-2 font-display text-[2rem] leading-tight text-foreground group-hover:text-gold-ink">{lead.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{lead.role}</p>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground">{lead.summary}</p>
            </Link>
          </Reveal>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-4">
            {rest.map((p, i) => (
              <li key={p.slug}>
                <Reveal delay={0.04 * (i % 4)}>
                  <Link to={personHref(p)} className="group block">
                    <Portrait p={p} />
                    <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.22em] text-gold-ink">{categoryLabel(p.categories[0])}</p>
                    <h3 className="mt-1 font-display text-lg leading-tight text-foreground group-hover:text-gold-ink">{p.name}</h3>
                    <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{p.role}</p>
                  </Link>
                </Reveal>
              </li>
            ))}
            <li>
              <Link
                to="/contact?topic=contribution&type=person"
                className="flex aspect-[4/5] flex-col justify-end border border-dashed border-[hsl(var(--gold)/0.6)] bg-[hsl(var(--gold)/0.06)] p-4 hover:bg-[hsl(var(--gold)/0.12)]"
              >
                <span className="font-display text-xl leading-tight text-foreground">Suggest a person</span>
                <span className="mt-1 text-xs text-muted-foreground">With sources, reviewed before publication</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
