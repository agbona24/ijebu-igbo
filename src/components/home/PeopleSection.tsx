import { Link } from "react-router-dom";
import { ArrowRight, Plus } from "lucide-react";
import { PEOPLE_SHELVES, posts } from "@/data/topics";
import { Img, Reveal, SectionHeader } from "@/components/site/primitives";
import { Tilt3D } from "@/components/site/cinema";

/** Home: the people of the seven towns, with a standing invitation to add notable figures. */
export default function PeopleSection() {
  const shelves = PEOPLE_SHELVES.slice(0, 4);
  return (
    <section aria-labelledby="people-title" className="section-padding bg-background">
      <div className="container-main">
        <SectionHeader
          eyebrow="People & leaders"
          title={<span id="people-title">The people behind the story</span>}
          intro="Founders remembered in oral history, the traders and farmers of the seven towns, women leaders and chiefs, and the sons and daughters who carry the name further."
          action={{ to: "/people", label: "Meet the people" }}
        />

        <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {shelves.map((s, i) => {
            const lead = posts(s.slugs)[0];
            return (
              <li key={s.id}>
                <Reveal delay={0.05 * i} className="h-full">
                  <Link to={`/people#${s.id}`} className="group flex h-full flex-col">
                    <Tilt3D max={9} className="shadow-[0_30px_60px_-35px_rgba(0,0,0,0.5)]">
                    <div className="aspect-[4/5] overflow-hidden bg-surface">
                      {lead && (
                        <Img src={lead.image} alt="" className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.05]" />
                      )}
                    </div>
                    </Tilt3D>
                    <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-ink">{s.eyebrow}</p>
                    <h3 className="mt-2 font-display text-[1.45rem] font-semibold leading-tight text-foreground group-hover:text-gold-ink">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.intro}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground">
                      {posts(s.slugs).length} articles <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <Reveal className="mt-14 flex flex-col gap-5 border border-dashed border-[hsl(var(--gold)/0.6)] bg-[hsl(var(--gold)/0.06)] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-ink">Directory of notable people</p>
            <p className="mt-2 font-display text-2xl leading-tight text-foreground">
              Politicians, public servants, artists, athletes and community builders
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              The directory is being built with the community. Suggest a name with sources and it will be reviewed before it is published.
            </p>
          </div>
          <Link to="/contact?topic=contribution&type=person" className="btn-dark shrink-0 self-start sm:self-auto">
            <Plus size={15} aria-hidden /> Suggest a person
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
