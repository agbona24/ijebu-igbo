import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, Play } from "lucide-react";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import ArchiveLightbox from "@/components/ArchiveLightbox";
import PageHero from "@/components/site/PageHero";
import { EmptyBlock } from "@/components/site/Blocks";
import { ArticleCard } from "@/components/site/TopicShelf";
import { Img, Reveal, SectionHeader } from "@/components/site/primitives";
import { ARCHIVE } from "@/data/gallery";
import { posts } from "@/data/topics";

const PATH = "/heritage/ojude-oba";
const still = (name: string) => `/images/events/ojude-oba-2026-${name}.webp`;

const FILMS = ARCHIVE.filter((a) => a.video?.includes("ojude-oba"));

const FACTS = [
  { label: "The name", value: "The king's forecourt", note: "Ojude Oba, in Yoruba" },
  { label: "The season", value: "Third day of Ileya", note: "Counted from Eid al-Kabir" },
  { label: "The host", value: "The Orimolusi", note: "Paramount ruler of Ijebu-Igbo" },
  { label: "Last held", value: "2026", note: "Announced for Friday 29 May" },
];

const DAY = [
  {
    title: "The regberegbe arrive",
    body: "Age-grade societies come in together, each in its own cloth. In 2026 one egbe filled the ground in navy and gold stripes, white beads at the neck and carved staffs held high.",
    image: still("egbe-staffs"),
    alt: "Members of an egbe in navy and gold striped aso-oke raise carved staffs at Ojude Oba Orimolusi 2026",
    position: "50% 42%",
  },
  {
    title: "The horses are led in",
    body: "Riders enter on horses dressed in sequins, tassels and flowers. Egbe Bobagunwa Asiwaju Orimolu presented the Kabiyesi with a horse at the 2026 festival.",
    image: still("riders"),
    alt: "Riders in striped aso-oke on decorated horses at Ojude Oba Orimolusi 2026",
    position: "50% 75%",
  },
  {
    title: "Dress is the display",
    body: "Families and friends agree on one cloth: aso-oke, lace, coral beads, tall geles and feathered fans, worn by the whole group at once.",
    image: still("aso-oke"),
    alt: "Celebrants in matching yellow dress and geles with coral beads at Ojude Oba Orimolusi 2026",
    position: "50% 60%",
  },
  {
    title: "Drums carry the homage",
    body: "Drummers walk beside the guests as they come forward to greet the throne, and brass and percussion keep the ground moving between arrivals.",
    image: still("drummer"),
    alt: "Guests in green walk in beside a drummer at Ojude Oba Orimolusi 2026",
    position: "50% 65%",
  },
];

const EGBE = ["Egbe Bobagunte", "Egbe Gbobanniyi", "Egbe Jagunmolu"];

const SOURCES = [
  { label: "Marvel TV Updates, 21 May 2026: the Orimolusi Palace celebration", href: "https://marveltvupdatesng.com/2026/05/21/fuji-icon-saheed-osupa-set-to-headline-2026-ojude-oba-orimolusi-celebration-in-ijebu-igbo/" },
  { label: "Pulse Nigeria, 29 May 2026: the history of Ojude Oba", href: "https://www.pulse.ng/story/ojude-oba-festival-history-2026052900375908853" },
  { label: "Wikipedia: Ojude Oba festival", href: "https://en.wikipedia.org/wiki/Ojude_Oba_festival" },
];

function Facts() {
  return (
    <section aria-label="Festival at a glance" className="border-b border-foreground/10 bg-background">
      <dl className="container-main grid grid-cols-2 gap-x-6 gap-y-6 py-7 sm:py-10 lg:grid-cols-4">
        {FACTS.map((f) => (
          <div key={f.label} className="border-l border-[hsl(var(--gold)/0.6)] pl-4">
            <dt className="text-sm text-muted-foreground">{f.label}</dt>
            <dd className="mt-1 font-display text-[1.2rem] font-semibold leading-tight text-foreground sm:text-2xl">{f.value}</dd>
            <dd className="mt-1 text-sm leading-snug text-muted-foreground">{f.note}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Films() {
  const [index, setIndex] = useState<number | null>(null);
  if (!FILMS.length) return null;
  return (
    <section id="films" aria-labelledby="films-title" className="scroll-mt-16 bg-royal py-10 text-ivory sm:py-20">
      <div className="container-main">
        <SectionHeader
          dark
          eyebrow="On film"
          title={<span id="films-title">Watch the 2026 festival</span>}
          intro="Four films from the ground: the horses, the arrivals, the dress and the evening's Fuji."
        />
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {FILMS.map((f, i) => (
            <li key={f.src}>
              <button type="button" onClick={() => setIndex(i)} className="group block w-full text-left">
                <span className="relative block aspect-[9/14] overflow-hidden bg-charcoal">
                  <Img src={f.src} alt="" className="h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
                  <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-black/40">
                    <Play size={16} className="ml-0.5 fill-white text-white" aria-hidden />
                  </span>
                </span>
                <span className="mt-3 block text-sm leading-snug text-white/75 group-hover:text-white">
                  <span className="sr-only">Play film: </span>
                  {f.caption}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <ArchiveLightbox items={FILMS} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </section>
  );
}

/** The festival's own page: what it is, how Ijebu-Igbo keeps it, the 2026 films and the next date. */
export default function OjudeObaPage() {
  const related = posts(["ojude-oba-festival-ijebu-igbo", "regberegbe-societies-ijebu-igbo", "traditional-attire-ijebu-igbo"]);
  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo path={PATH} />
      <main id="main">
        <PageHero
          eyebrow="Festival"
          title="Ojude Oba Orimolusi"
          intro="Each year after Ileya, the sons and daughters of Ijebu-Igbo come home in their finest cloth to greet the Orimolusi, with horses, drums and the age-grade societies."
          crumbs={[{ label: "Festivals", to: "/heritage/festivals" }, { label: "Ojude Oba" }]}
          image={{
            src: still("dressed-horse"),
            alt: "A rider on a horse dressed in green sequins and gold tassels at Ojude Oba Orimolusi 2026",
            position: "50% 72%",
            caption: "Ojude Oba Orimolusi, 2026",
          }}
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#films" className="btn-primary"><Play size={15} aria-hidden /> Watch the films</a>
            <a href="#next" className="btn-outline-light"><CalendarDays size={15} aria-hidden /> The next festival</a>
          </div>
        </PageHero>

        <Facts />

        <section aria-labelledby="meaning-title" className="section-padding bg-background">
          <div className="container-main grid gap-6 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-5">
              <h2 id="meaning-title" className="heading-section">A homecoming at the palace</h2>
            </Reveal>
            <Reveal className="space-y-4 text-body lg:col-span-7">
              <p>
                Ojude Oba is the great homage of the Ijebu people. The best-known gathering is in Ijebu-Ode, before the
                Awujale of Ijebuland. Ijebu-Igbo keeps the season at home too, as Ojude Oba Orimolusi, with the{" "}
                <Link to="/royal/orimolusi/jaiyeoba-adebajo" className="font-medium text-foreground underline decoration-[hsl(var(--gold))] underline-offset-4">Orimolusi</Link>{" "}
                presiding.
              </p>
              <p>
                It is a day for being seen together. Families and age-mates arrive as one body, greet the throne, and stay
                for the music. For many who live in Lagos or abroad, it is the date the trip home is planned around.
              </p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="day-title" className="section-padding bg-surface">
          <div className="container-main">
            <SectionHeader eyebrow="The day" title={<span id="day-title">What you will see</span>} />
            <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {DAY.map((d, i) => (
                <Reveal as="li" key={d.title} delay={0.05 * i}>
                  <div className="aspect-[4/3] overflow-hidden bg-royal sm:aspect-[4/5]">
                    <Img src={d.image} alt={d.alt} position={d.position} />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold leading-tight text-foreground">{d.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{d.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <figure className="relative bg-royal">
          <div className="aspect-[4/3] overflow-hidden sm:aspect-[21/9]">
            <Img src={still("crowd-dusk")} alt="A crowd fills the ground at dusk during Ojude Oba Orimolusi 2026" position="50% 80%" />
          </div>
          <figcaption className="bg-royal text-ivory">
            <p className="container-main py-4 text-sm leading-relaxed text-white/75">
              Evening at the 2026 festival, when the crowd gathered for the Fuji musician Saheed Osupa.
            </p>
          </figcaption>
        </figure>

        <Films />

        <section aria-labelledby="history-title" className="section-padding bg-background">
          <div className="container-main grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <h2 id="history-title" className="heading-section">Where it comes from</h2>
              <div className="mt-5 space-y-4 text-body">
                <p>
                  The festival began in Ijebu-Ode in the late nineteenth century. The account most often told credits Chief
                  Balogun Kuku, a wealthy war chief who became a Muslim and led his household to the palace to greet the
                  Awujale after Ileya. That gathering, first called Ita Oba, grew into Ojude Oba.
                </p>
                <p>
                  Sources differ on the exact year and on who led the first procession. Some trace the practice to the
                  town's earliest Muslim converts. What they share is the shape of it: thanks to the king, given in his
                  forecourt, a few days after the feast.
                </p>
                <p>
                  When Ijebu-Igbo first held its own gathering has not yet been documented here. If your family remembers,{" "}
                  <Link to="/contact?topic=contribution&type=oral-history" className="font-medium text-foreground underline decoration-[hsl(var(--gold))] underline-offset-4">tell us</Link>.
                </p>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-5">
              <div className="border border-border bg-card p-5 sm:p-8">
                <h2 className="font-display text-2xl font-semibold leading-tight text-foreground">The regberegbe of Ijebu-Igbo</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                  In 2006 the{" "}
                  <Link to="/royal/obas/sopenlukale" className="font-medium text-foreground underline decoration-[hsl(var(--gold))] underline-offset-4">Sopenlukale of Oke-Sopen</Link>,
                  Oba (Dr.) M. A. Yusuf, re-established the age-grade societies of Ojude Oba Ijebu-Igbo, founding three.
                </p>
                <ul className="mt-5 divide-y divide-foreground/10 border-y border-foreground/10">
                  {EGBE.map((e) => (
                    <li key={e} className="py-3 font-display text-lg text-foreground">{e}</li>
                  ))}
                </ul>
                <Link to="/library/regberegbe-societies-ijebu-igbo" className="link-gold mt-5 text-foreground">
                  About the societies <ArrowRight size={14} aria-hidden />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="next" aria-labelledby="next-title" className="section-padding scroll-mt-16 bg-secondary text-ivory">
          <div className="container-main grid gap-8 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-7">
              <h2 id="next-title" className="heading-section text-ivory">Planning for 2027</h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">
                No date has been announced yet. Eid al-Kabir is expected around 16 or 17 May 2027, which would place the
                festival at about 18 or 19 May. The feast depends on the sighting of the moon, so wait for the palace to
                confirm before you book travel.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link to="/explore/tourism" className="btn-primary">Plan a visit <ArrowRight size={14} aria-hidden /></Link>
                <Link to="/contact" className="btn-outline-light">Ask a question</Link>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-5">
              <h3 className="font-display text-xl font-semibold text-ivory">Before you come</h3>
              <ul className="mt-3 divide-y divide-white/15 border-y border-white/15 text-[15px] leading-relaxed text-white/75">
                <li className="py-3">Book a room early. Many people come home at once and hotels in town are few.</li>
                <li className="py-3">Joining a family or egbe? Ask about the year's cloth in good time for sewing.</li>
                <li className="py-3">Bring water and shade. The ground is open and the arrivals run through the afternoon.</li>
              </ul>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="read-title" className="section-padding bg-background">
          <div className="container-main">
            <h2 id="read-title" className="heading-section">Read more</h2>
            <div className="mt-7 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => <ArticleCard key={p.slug} post={p} />)}
            </div>
            <div className="mt-10 sm:mt-14">
              <EmptyBlock
                block={{
                  type: "empty",
                  title: "Were you there?",
                  body: "Send photographs and films from any year of Ojude Oba in Ijebu-Igbo. We review them and credit you when they are published.",
                  contribute: "photographs",
                  needs: ["The year", "The egbe or family shown", "Who took the picture", "Names of people, with their permission"],
                }}
              />
            </div>
            <div className="mt-10 text-sm leading-relaxed text-muted-foreground">
              <h2 className="font-semibold text-foreground">Sources</h2>
              <ul className="mt-2 space-y-1">
                {SOURCES.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground">{s.label}</a>
                  </li>
                ))}
                <li>Films and stills from Ojude Oba Orimolusi 2026, held in this archive.</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
