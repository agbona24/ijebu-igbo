import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { CULTURE_SHELVES, posts } from "@/data/topics";
import { Img, Reveal } from "@/components/site/primitives";

/** Home: the living culture, led by Ojude Oba, with a door into each shelf of /culture. */
export default function CultureFestivals() {
  return (
    <section aria-labelledby="culture-title" className="section-padding grain relative bg-secondary text-ivory">
      <div className="container-main relative">
        <Reveal className="grid gap-3 sm:gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="label-accent on-dark">Culture &amp; festivals</p>
            <h2 id="culture-title" className="heading-section text-ivory">
              A culture that is <span className="italic text-gold-light">lived</span>, not only remembered
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-white/70 lg:col-span-4 lg:col-start-9">
            Festivals and royal ceremony, praise poetry and proverbs, dress, drumming, faith and food.
          </p>
        </Reveal>

        <div className="mt-6 grid gap-5 sm:mt-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Feature: Ojude Oba */}
          <Reveal className="lg:col-span-5">
            <Link to="/heritage/culture#festivals" className="group relative block overflow-hidden bg-charcoal">
              <div className="aspect-square sm:aspect-[16/11] lg:aspect-[4/5]">
                <Img
                  src="/images/events/kabiyesi-horse-gift-ojude-oba-2026.webp"
                  alt="A horse presented to Kabiyesi during Ojude Oba 2026"
                  position="50% 35%"
                  className="h-full w-full object-cover opacity-90 transition duration-[1.2s] group-hover:scale-[1.04]"
                />
              </div>
              <span className="absolute inset-0 bg-gradient-to-t from-royal via-royal/30 to-transparent" aria-hidden />
              <span className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-black/30 backdrop-blur-sm">
                <Play size={17} className="ml-0.5 fill-white text-white" aria-hidden />
              </span>
              <span className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-light">Festival · 2026</span>
                <span className="mt-2 block font-display text-[2rem] font-semibold leading-tight text-ivory sm:text-[2.4rem]">Ojude Oba</span>
                <span className="mt-2 block max-w-sm text-sm leading-relaxed text-white/70">
                  Films and photographs of Ijebu-Igbo's sons and daughters honouring the Orimolusi.
                </span>
                <span className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                  Festivals <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </span>
            </Link>
          </Reveal>

          {/* Shelves */}
          <ol className="divide-y divide-white/10 border-y border-white/10 lg:col-span-7">
            {CULTURE_SHELVES.map((s, i) => {
              const count = posts(s.slugs).length;
              return (
                <li key={s.id}>
                  <Link to={`/heritage/culture#${s.id}`} className="group grid grid-cols-[1.75rem_1fr_auto] items-start gap-3 py-4 sm:grid-cols-[2.5rem_1fr_auto] sm:gap-4 sm:py-7">
                    <span className="pt-1 text-[11px] font-semibold tracking-[0.2em] text-gold-light">{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.26em] text-white/45">
                        {s.eyebrow}
                        {s.empty ? " · being documented" : ` · ${count} ${count === 1 ? "article" : "articles"}`}
                      </span>
                      <span className="mt-1 block font-display text-[1.2rem] leading-tight text-ivory transition-colors group-hover:text-gold-light sm:text-[1.7rem]">
                        {s.title}
                      </span>
                      <span className="mt-2 hidden max-w-xl text-sm leading-relaxed text-white/60 sm:block">{s.intro}</span>
                    </span>
                    <ArrowUpRight size={18} className="mt-1 text-gold-light transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-7 sm:mt-10">
          <Link to="/heritage/culture" className="btn-outline-light w-full sm:w-auto">
            Explore culture &amp; traditions <ArrowRight size={14} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
