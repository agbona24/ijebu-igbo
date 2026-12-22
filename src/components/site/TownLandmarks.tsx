import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { Img, ImageReveal, Reveal } from "@/components/site/primitives";
import { PLACES } from "@/data/places";
import { TOWNS, type Town } from "@/data/towns";

/**
 * Closing band of every town page: the town's recorded landmarks (from
 * src/data/places.ts) and a way on to the neighbouring towns. A town with no
 * recorded landmark says so and invites a contribution; nothing is invented.
 *
 * Pass `showPlaces={false}` on a town page that already shows its own places
 * gallery, so the same landmarks are not listed twice.
 */
export default function TownLandmarks({ town, showPlaces = true }: { town: Town; showPlaces?: boolean }) {
  const places = PLACES.filter((p) => p.href === town.slug);
  const i = TOWNS.findIndex((t) => t.key === town.key);
  const prev = TOWNS[(i + TOWNS.length - 1) % TOWNS.length];
  const next = TOWNS[(i + 1) % TOWNS.length];

  return (
    <>
      {showPlaces && (
      <section aria-labelledby="landmarks-title" className="grain relative bg-royal py-12 text-ivory sm:py-16">
        <div className="container-main relative z-10">
          <Reveal className="on-dark max-w-2xl">
            <p className="label-accent">Landmarks</p>
            <h2 id="landmarks-title" className="heading-section text-ivory">
              Places to know in {town.name}
            </h2>
          </Reveal>

          {places.length > 0 ? (
            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-5 sm:gap-y-8 md:grid-cols-3 lg:grid-cols-4">
              {places.map((p, n) => (
                <li key={p.id}>
                  <ImageReveal className="aspect-[4/3] bg-charcoal" delay={(n % 4) * 0.08}>
                    <Img src={p.image} alt={p.name} />
                  </ImageReveal>
                  <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light">{p.category}</p>
                  <h3 className="mt-1 font-display text-base font-semibold leading-tight sm:text-xl">{p.name}</h3>
                  {p.description && <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-white/65">{p.description}</p>}
                  {p.article && (
                    <Link to={`/library/${p.article}`} className="link-gold mt-3 text-gold-light">
                      Read more <ArrowRight size={13} aria-hidden />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <Reveal className="mt-10 max-w-xl border-l border-accent pl-6">
              <MapPin size={18} className="mb-3 text-gold" aria-hidden />
              <p className="font-display text-xl leading-snug">Landmarks of {town.name} are still being documented.</p>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                If you hold photographs or records of its shrines, markets, schools, palaces or historic buildings, the archive would like to hear from you.
              </p>
              <Link to="/contact?topic=contribution&type=photographs" className="link-gold mt-5 text-gold-light">
                Contribute a record <ArrowRight size={13} aria-hidden />
              </Link>
            </Reveal>
          )}
        </div>
      </section>
      )}

      <nav aria-label="Neighbouring towns" className="border-t border-foreground/10 bg-background">
        <div className="container-main grid grid-cols-2 divide-x divide-foreground/10">
          {[
            { t: prev, dir: "prev" as const },
            { t: next, dir: "next" as const },
          ].map(({ t, dir }) => (
            <Link
              key={dir}
              to={t.slug}
              className={`group flex flex-col gap-1 py-6 sm:py-8 ${dir === "next" ? "items-end pl-4 text-right" : "pr-4"}`}
            >
              <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-ink">
                {dir === "prev" && <ArrowLeft size={13} aria-hidden />}
                Town {t.numeral}
                {dir === "next" && <ArrowRight size={13} aria-hidden />}
              </span>
              <span className="font-display text-2xl font-semibold leading-tight text-foreground transition-colors group-hover:text-gold-ink sm:text-3xl">
                {t.name}
              </span>
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
