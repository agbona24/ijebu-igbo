import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/primitives";
import { TOTAL_BAALES, TOWNS } from "@/data/towns";
import { BLOG_POSTS } from "@/data/blogPosts";

const FIGURES = [
  { value: "1", label: "Paramount Orimolusi", note: "His Royal Majesty" },
  { value: String(TOWNS.length), label: "Town Obas", note: "His Royal Highness" },
  { value: String(TOTAL_BAALES), label: "Baales recorded", note: "across the five founding towns" },
  { value: `${BLOG_POSTS.length}`, label: "Library articles", note: "and growing" },
];

/** Opening statement after the hero: what Ijebu-Igbo is, in one breath. */
export default function KingdomIntro() {
  return (
    <section aria-labelledby="intro-title" className="section-padding bg-background">
      <div className="container-main">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <p className="label-accent">The Kingdom</p>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              A Yoruba kingdom in Ijebu-North Local Government Area of Ogun State, South-West Nigeria.
            </p>
          </Reveal>

          <div className="lg:col-span-8">
            <Reveal>
              <h2
                id="intro-title"
                className="font-display text-[clamp(1.9rem,1.2rem+2.6vw,3.25rem)] font-medium leading-[1.12] text-foreground"
              >
                Ijebu-Igbo is not a single town but a kingdom of seven towns, each governed by its own Oba —
                <span className="italic text-gold-ink"> all owing allegiance to the paramount Orimolusi.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-8 grid gap-6 sm:grid-cols-2 sm:gap-10">
              <p className="text-body">
                The “Igbo” in its name is a Yoruba word for forest — the wooded land its hunter-founders settled.
                Five hunting camps, “Ugbo Marun-un”, grew into Oke-Sopen, Ojowo, Atikori, Oke-Agbo and Japara.
              </p>
              <p className="text-body">
                Imope-Ijebu and Aparaki, long led by Olori-Ilu, have since been elevated to full Obaship, bringing
                the Town Obas under the Orimolusi to seven.{" "}
                <Link to="/library/seven-town-obas-of-ijebu-igbo" className="font-medium text-foreground underline decoration-[hsl(var(--gold))] underline-offset-4 hover:text-gold-ink">
                  Read the full account
                </Link>
                .
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.15}>
          <dl className="mt-16 grid grid-cols-2 border-t border-foreground/15 lg:grid-cols-4">
            {FIGURES.map((f, i) => (
              <div
                key={f.label}
                className={`py-8 pr-4 ${i % 2 === 1 ? "pl-6 border-l border-foreground/15" : ""} ${i >= 2 ? "border-t border-foreground/15 lg:border-t-0" : ""} lg:pl-8 lg:first:pl-0 ${i > 0 ? "lg:border-l lg:border-foreground/15" : ""}`}
              >
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="block font-display text-[clamp(2.75rem,2rem+2.5vw,4.25rem)] font-medium leading-none text-foreground tabular-nums">
                    {f.value}
                  </span>
                  <span className="mt-3 block text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground">{f.label}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{f.note}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="mt-4 flex justify-end">
          <Link to="/royal/institutions" className="link-gold text-foreground">
            The ruling hierarchy <ArrowRight size={14} aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
