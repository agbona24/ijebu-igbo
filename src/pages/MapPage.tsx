import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import PageHero from "@/components/site/PageHero";
import { EmptyBlock, PlaceCard } from "@/components/site/Blocks";
import { Img } from "@/components/site/primitives";
import { TOWNS } from "@/data/towns";
import { PLACES } from "@/data/places";
import { findPage } from "@/lib/sitemap";

const mapsSearch = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

/**
 * Town map. Until verified coordinates are gathered for each town and place,
 * the map shows Ijebu-Igbo itself and each entry opens a map search by name;
 * no pin positions are guessed.
 */
export default function MapPage() {
  const page = findPage("/explore/map")!;
  const mapped = PLACES.filter((p) => p.mapQuery);
  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo path="/explore/map" />
      <main id="main">
        <PageHero
          eyebrow={page.section.title}
          title="Ijebu-Igbo on the map"
          intro="Ijebu-Igbo lies in Ijebu-North Local Government Area of Ogun State. Find each town and recorded place below."
          crumbs={[{ label: page.section.title, to: page.section.path }, { label: page.title }]}
          backdrop={page.section.image}
        />

        <section className="section-padding bg-background">
          <div className="container-main grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="aspect-[4/3] overflow-hidden border border-border bg-surface">
                <iframe
                  title="Map of Ijebu-Igbo, Ogun State"
                  src="https://www.google.com/maps?q=Ijebu-Igbo%2C%20Ogun%20State%2C%20Nigeria&z=13&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
              <p className="mt-3 text-xs text-muted-foreground">Map data © Google. Town and place pins will be added as verified locations are recorded.</p>
            </div>
            <div className="lg:col-span-5">
              <h2 className="font-display text-[1.8rem] font-semibold leading-tight text-foreground">The seven towns</h2>
              <ul className="mt-6 divide-y divide-foreground/10 border-y border-foreground/10">
                {TOWNS.map((t) => (
                  <li key={t.key} className="flex items-center gap-4 py-3">
                    <span className="h-12 w-16 shrink-0 overflow-hidden bg-surface">
                      <Img src={t.image} alt="" position={t.imagePosition} className="h-full w-full object-cover" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <Link to={t.slug} className="font-display text-lg leading-tight text-foreground hover:text-gold-ink">
                        {t.numeral}. {t.name}
                      </Link>
                      <span className="block text-xs text-muted-foreground">{t.oba.title}</span>
                    </span>
                    <a
                      href={mapsSearch(`${t.name}, Ijebu-Igbo, Ogun State, Nigeria`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground"
                      aria-label={`Search for ${t.name} on Google Maps`}
                    >
                      <MapPin size={13} aria-hidden /> Map
                    </a>
                  </li>
                ))}
              </ul>
              <Link to="/explore/towns" className="link-gold mt-6 text-sm text-foreground">
                About the seven towns <ArrowRight size={14} aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        {mapped.length > 0 && (
          <section className="py-14 sm:py-20 bg-surface">
            <div className="container-main">
              <h2 className="mb-8 border-t border-foreground/15 pt-6 font-display text-[1.8rem] font-semibold text-foreground">
                Places you can find on a map <span className="ml-2 text-sm font-normal text-muted-foreground">{mapped.length}</span>
              </h2>
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {mapped.map((p) => (
                  <li key={p.id}>
                    <PlaceCard place={p} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="py-14 sm:py-20 bg-background">
          <div className="container-main">
            <EmptyBlock
              block={{
                type: "empty",
                title: "An interactive map is being prepared",
                body: "Pins for every town, quarter, palace and landmark will be added once their locations are confirmed. If you can confirm a location, send it with a photograph.",
                contribute: "documents",
                needs: ["Name of the place", "Town and quarter", "GPS position or a Google Maps link", "A photograph"],
              }}
            />
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
