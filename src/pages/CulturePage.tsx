import { Link } from "react-router-dom";
import { Play } from "lucide-react";
import TopicHub from "@/components/site/TopicHub";
import { CULTURE_SHELVES } from "@/data/topics";
import { ARCHIVE } from "@/data/gallery";
import { Img, Reveal } from "@/components/site/primitives";

/** Festival films already held in the gallery archive. */
const FILMS = ARCHIVE.filter((a) => a.video).slice(0, 4);

function FestivalFilms() {
  if (!FILMS.length) return null;
  return (
    <section aria-labelledby="films-title" className="bg-royal py-10 text-ivory sm:py-20">
      <div className="container-main">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="label-accent on-dark">On film · Ojude Oba 2026</p>
            <h2 id="films-title" className="heading-section text-ivory">The festival in motion</h2>
          </div>
          <Link to="/gallery?category=Cultural%20festivals" className="link-gold text-gold-light">
            All festival media
          </Link>
        </Reveal>
        <ul className="mt-6 grid sm:mt-10 grid-cols-2 gap-4 lg:grid-cols-4">
          {FILMS.map((f) => (
            <li key={f.src}>
              <Link to={`/gallery?category=${encodeURIComponent(f.category)}`} className="group block">
                <div className="relative aspect-[9/14] overflow-hidden bg-charcoal">
                  <Img src={f.src} alt={f.alt} className="h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
                  <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-black/30 backdrop-blur-sm">
                    <Play size={15} className="ml-0.5 fill-white text-white" aria-hidden />
                  </span>
                </div>
                <p className="mt-3 line-clamp-2 text-sm leading-snug text-white/75 group-hover:text-white">{f.caption}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function CulturePage() {
  return (
    <TopicHub
      path="/heritage/culture"
      eyebrow="Culture & Traditions"
      title={<>Festivals, food &amp; the living culture of Ijebu-Igbo</>}
      intro="Ojude Oba and the Agemo rites, oriki and proverbs, royal dress and the talking drum, faith, age-grade clubs and the markets that feed the kingdom, gathered from the Heritage Library."
      crumbs={[{ label: "Culture & Traditions" }]}
      backdrop="/images/oke-sopen/iledi-osugbo-ibile.webp"
      shelves={CULTURE_SHELVES}
      feature={<FestivalFilms />}
    />
  );
}
