import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import ParallaxImage from "./ParallaxImage";
import { Reveal } from "@/components/site/primitives";

const CARDS = [
  { title: "Our People", note: "Heroes, leaders, scholars and builders", to: "/people", image: "/images/japara/japara-current-chiefs.webp", position: "50% 25%" },
  { title: "Our Royalty", note: "The Orimolusi and the seven Town Obas", to: "/royal", image: "/images/hero/orimolusi-portrait-800.webp", position: "50% 15%" },
  { title: "Our Towns", note: "Seven towns, one shared heritage", to: "/explore/towns", image: "/images/oke-sopen/royal-archway-oba-sopenlukale.webp", position: "50% 50%" },
  { title: "Our History", note: "From the hunting camps to today", to: "/heritage/history", image: "/images/hero/aafin-orimolusi-palace-960.webp", position: "50% 45%" },
  { title: "Our Culture", note: "Festivals, food, dress and music", to: "/heritage/culture", image: "/images/events/kabiyesi-horse-gift-ojude-oba-2026.webp", position: "50% 35%" },
  { title: "Our Future", note: "Education, enterprise and development", to: "/discover/development", image: "/images/story/abraham-adesanya-polytechnic-1100.webp", position: "50% 50%" },
];

/** Section A: six doors into the archive. */
export default function DiscoveryCards() {
  return (
    <section aria-labelledby="discover-title" className="bg-background pb-20 sm:pb-28">
      <div className="container-main">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="label-accent">Explore Ijebu-Igbo</p>
            <h2 id="discover-title" className="heading-section">
              Six ways into <em className="text-gold-ink">the story</em>
            </h2>
          </div>
          <p className="text-lead lg:col-span-5">Begin with the people, the throne, the towns, the past, the culture or the future.</p>
        </Reveal>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {CARDS.map((c, i) => (
            <li key={c.title} className={i === 0 || i === 4 ? "lg:row-span-2" : undefined}>
              <Reveal delay={0.05 * (i % 3)} className="h-full">
                <Link to={c.to} className="group relative block h-full min-h-[300px] overflow-hidden bg-[#0b1120] text-[#F5F0E7]">
                  <ParallaxImage
                    src={c.image}
                    alt=""
                    position={c.position}
                    className="absolute inset-0"
                    imgClassName="opacity-80 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120] via-[#0b1120]/40 to-transparent" />
                  <div className="relative flex h-full min-h-[300px] flex-col justify-end p-7">
                    <span className="text-[10px] font-semibold tracking-[0.26em] text-[#D9B25A]">{String(i + 1).padStart(2, "0")}</span>
                    <span className="mt-2 flex items-end justify-between gap-4">
                      <span>
                        <span className="block font-display text-[2rem] leading-none">{c.title}</span>
                        <span className="mt-2 block text-sm text-white/70">{c.note}</span>
                      </span>
                      <ArrowUpRight size={20} className="shrink-0 text-[#D9B25A] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
                    </span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
