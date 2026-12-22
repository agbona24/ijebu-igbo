import { Link } from "react-router-dom";
import { Archive, ArrowRight, ArrowUpRight, BookOpen, Crown, Plus, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import PageHero from "@/components/site/PageHero";
import { Img, Reveal, SectionHeader } from "@/components/site/primitives";
import { TOWNS, TOWN_OBAS } from "@/data/towns";
import { TOWNS_WITHOUT_PLACES } from "@/data/places";
import { BLOG_POSTS } from "@/data/blogPosts";
import { ARCHIVE } from "@/data/gallery";

const PILLARS = [
  { icon: Archive, title: "Preserve", body: "Documenting the Orimolusi throne, the seven Town Obas and the history of Ijebu-Igbo before it is lost to time." },
  { icon: BookOpen, title: "Document", body: "Recording oriki, chieftaincy lines, quarters, landmarks, food and festivals with the care given to any national archive." },
  { icon: Crown, title: "Honour", body: "Giving every reigning and past Oba, and every son and daughter who has served the towns, a proper and respectful record." },
  { icon: Users, title: "Connect", body: "Making all of it freely available to anyone with roots in Ijebu-Igbo, wherever they are in the world." },
];

/** Past, present and future: where each part of the story lives on the site. */
const ERAS = [
  {
    era: "The past",
    title: "Where we come from",
    body: "Five hunting camps, the founders remembered in oral history, the Orimolusi throne and its lineage, and the colonial and modern records of the towns.",
    image: "/images/oba-adeboye.webp",
    position: "50% 15%",
    links: [
      { label: "History & timeline", to: "/heritage/timeline" },
      { label: "The founders", to: "/people#founders" },
      { label: "Past rulers of the throne", to: "/library/past-orimolusi-kings-history" },
    ],
  },
  {
    era: "The present",
    title: "Who we are today",
    body: "The reigning Orimolusi and seven Town Obas, the life of each town, its markets, faiths and festivals, and the places that define it.",
    image: "/images/hero/orimolusi-portrait-800.webp",
    position: "50% 15%",
    links: [
      { label: "Royalty & Obas", to: "/royal/obas" },
      { label: "Culture & festivals", to: "/heritage/culture" },
      { label: "Places of interest", to: "/explore/places" },
    ],
  },
  {
    era: "The future",
    title: "Where we are going",
    body: "Schools and learning, community projects and the next generation. This part of the record is the one still being written, with the people of Ijebu-Igbo.",
    image: "/images/oke-sopen/molusi-college.webp",
    links: [
      { label: "Schools & learning", to: "/people#education" },
      { label: "Community projects in Japara", to: "/towns/japara" },
      { label: "Add to the record", to: "/contribute" },
    ],
  },
];

const undocumentedObas = TOWN_OBAS.filter((o) => !o.biography?.length);

/** Topics with little or no material yet: shown openly so the community can fill them. */
const GAPS = [
  { title: "Food & recipes", body: "Dishes, recipes and food traditions of the seven towns.", to: "/contact?topic=contribution&type=food" },
  { title: "Heroes & notable people", body: "Politicians, public servants, artists, athletes and community builders.", to: "/contact?topic=contribution&type=person" },
  {
    title: "Town Oba biographies",
    body: `${undocumentedObas.length} of ${TOWN_OBAS.length} Town Obas still need a documented biography.`,
    to: "/contact?topic=contribution&type=corrections",
  },
  {
    title: "Places in every town",
    body: `Landmarks of ${TOWNS_WITHOUT_PLACES.join(", ").replace(/, ([^,]*)$/, " and $1")} are not yet recorded.`,
    to: "/contact?topic=contribution&type=photographs",
  },
  { title: "Plans for the future", body: "Development projects, associations and initiatives shaping what comes next.", to: "/contact?topic=contribution&type=documents" },
];

export default function AboutPage() {
  const FIGURES = [
    { value: TOWNS.length, label: "Towns" },
    { value: TOWNS.length + 1, label: "Obas" },
    { value: BLOG_POSTS.length, label: "Articles" },
    { value: ARCHIVE.length, label: "Photographs & films" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar overlay />
      <Seo path="/about" />

      <main id="main">
        <PageHero
          eyebrow="About Ijebu-Igbo Heritage"
          title={<>Everything <span className="whitespace-nowrap">Ijebu-Igbo.</span> <span className="italic text-gold-light">Past, present and future.</span></>}
          crumbs={[{ label: "About" }]}
          intro="One home for the kingdom's royalty, towns, people, culture, food, heroes and places, built with the community and free for everyone with roots in Ijebu-Igbo."
          image={{ src: "/images/ijebu-igbo-council-of-obas.webp", alt: "The Ijebu-Igbo Council of Obas", caption: "The Ijebu-Igbo Council of Obas" }}
        >
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t sm:mt-10 sm:gap-6 border-white/10 pt-6 sm:grid-cols-4">
            {FIGURES.map((f) => (
              <div key={f.label} className="flex flex-col-reverse gap-1">
                <dt className="text-[11px] uppercase tracking-[0.2em] text-white/50">{f.label}</dt>
                <dd className="font-display text-[2.2rem] font-semibold leading-none text-ivory">{f.value}</dd>
              </div>
            ))}
          </dl>
        </PageHero>

        {/* Who we are */}
        <section aria-labelledby="who-title" className="section-padding">
          <div className="container-main grid gap-14 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <div className="relative">
                <div className="aspect-square overflow-hidden bg-surface sm:aspect-[4/5]">
                  <Img src="/images/japara/japara-current-chiefs.webp" alt="Chiefs of Japara, Ijebu-Igbo" className="h-full w-full object-cover" />
                </div>
                <div className="absolute -bottom-6 left-6 right-6 bg-royal p-5 text-ivory sm:left-10 sm:right-auto sm:max-w-xs">
                  <p className="font-display text-xl text-gold-light">Ẹ̀yin Ọmọ Orímólúsí</p>
                  <p className="mt-1 text-sm text-white/70">The sons and daughters of the Orimolusi Kingdom, at home and abroad.</p>
                </div>
              </div>
            </Reveal>
            <div className="lg:col-span-7 lg:pt-6">
              <Reveal>
                <p className="label-accent">Who we are</p>
                <h2 id="who-title" className="heading-section">Proudly Ọmọ Alárè</h2>
                <p className="text-lead mt-3 sm:mt-6">
                  Being an Ọmọ Alárè is more than a title. It is a heritage of resilience, enterprise and community. From the markets of
                  Ijebu-Igbo to cities around the world, the sons and daughters of this kingdom carry its pride, culture and values wherever they go.
                </p>
              </Reveal>
              <Reveal delay={0.1} className="mt-6 grid gap-5 sm:mt-8 sm:gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="font-display text-xl font-semibold">What this site is</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    A free, growing record of everything Ijebu-Igbo: the Orimolusi throne and the seven Town Obas, the towns and their quarters,
                    the people, culture, food, festivals and places that make up the kingdom.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold">What we do</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    We document royal genealogies, town histories, traditions and heritage sites, publish them in one place, correct the record
                    where it is wrong, and fill it in where it is missing.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.15} className="mt-7 border-l-2 sm:mt-10 border-accent pl-5">
                <p className="font-display text-xl italic leading-snug sm:text-2xl">“Ọmọ tí a kò kọ́, ni yóò ta ilé tí a kọ́”</p>
                <p className="mt-2 text-sm text-muted-foreground">The child we do not teach will sell the house we built. We invest in our future.</p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Past, present, future */}
        <section aria-labelledby="eras-title" className="section-padding bg-surface">
          <div className="container-main">
            <SectionHeader
              eyebrow="One story, three tenses"
              title={<span id="eras-title">The past, present and future of Ijebu-Igbo</span>}
              intro="Every page on the site belongs to one part of the same story."
            />
            <ol className="grid gap-4 sm:gap-6 lg:grid-cols-3">
              {ERAS.map((e, i) => (
                <li key={e.era}>
                  <Reveal delay={0.06 * i} className="flex h-full flex-col bg-card">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Img src={e.image} alt="" position={e.position} className="h-full w-full object-cover" />
                      <span className="absolute left-0 top-0 bg-royal px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-light">
                        {String(i + 1).padStart(2, "0")} · {e.era}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-4 sm:p-7">
                      <h3 className="font-display text-[1.35rem] sm:text-[1.7rem] font-semibold leading-tight">{e.title}</h3>
                      <p className="mb-3 mt-2 text-sm leading-relaxed text-muted-foreground sm:mt-3">{e.body}</p>
                      <ul className="mt-auto divide-y divide-foreground/10 border-t border-foreground/10 pt-2">
                        {e.links.map((l) => (
                          <li key={l.to}>
                            <Link to={l.to} className="group flex items-center justify-between py-3 text-sm font-medium hover:text-gold-ink">
                              {l.label}
                              <ArrowUpRight size={15} className="text-gold-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Principles */}
        <section aria-labelledby="pillars-title" className="section-padding">
          <div className="container-main">
            <SectionHeader eyebrow="Our principles" title={<span id="pillars-title">What this site stands for</span>} intro="Four principles behind everything published here. Every record is reviewed, and sources are shown where we have them." />
            <ul className="grid gap-px bg-foreground/10 sm:grid-cols-2 lg:grid-cols-4">
              {PILLARS.map((p) => (
                <li key={p.title} className="bg-background py-5 sm:p-7">
                  <p.icon size={26} strokeWidth={1.4} className="text-gold-ink" aria-hidden />
                  <h3 className="mt-2 font-display text-xl sm:mt-5 sm:text-2xl font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Gaps */}
        <section aria-labelledby="gaps-title" className="section-padding bg-surface">
          <div className="container-main">
            <SectionHeader
              eyebrow="Still being written"
              title={<span id="gaps-title">Help us complete the story</span>}
              intro="These parts of Ijebu-Igbo's story have little or nothing on the site yet. Each contribution is reviewed before it is published."
            />
            <ul className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {GAPS.map((g) => (
                <li key={g.title}>
                  <Link to={g.to} className="group flex h-full flex-col border border-dashed border-[hsl(var(--gold)/0.6)] bg-background p-4 sm:p-6 transition-colors hover:border-solid hover:bg-[hsl(var(--gold)/0.06)]">
                    <p className="hidden text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-ink sm:block">Being documented</p>
                    <h3 className="font-display text-lg font-semibold leading-tight sm:mt-2 sm:text-xl">{g.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground sm:mt-2">{g.body}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-3 sm:pt-5 text-[11px] font-semibold uppercase tracking-[0.2em]">
                      <Plus size={13} aria-hidden /> Contribute
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Signature */}
        <section className="bg-royal py-11 text-center text-ivory sm:py-20">
          <div className="container-main max-w-3xl">
            <p className="font-display text-[clamp(2rem,4vw,3rem)] italic text-gold-light">Ijebu Igbo kì í ṣofo</p>
            <p className="mt-3 text-white/70">
              “Ijebu-Igbo never runs dry”: a kingdom of seven towns, one crown, and a story worth keeping for the generations to come.
            </p>
            <Link to="/explore/towns" className="btn-outline-light mt-8">
              Begin with the seven towns <ArrowRight size={14} aria-hidden />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
