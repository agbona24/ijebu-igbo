import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight } from "lucide-react";
import { gsap } from "./gsap";
import AnimatedHeritageMap from "./AnimatedHeritageMap";
import { Atmosphere, SceneText } from "./StoryParts";
import { STORY_PEOPLE, STORY_SCENES, isPlaceholder, type StoryScene, type StoryTile } from "@/data/story";
import { findPerson, type Person } from "@/data/people";
import { cn } from "@/lib/utils";

const PORTRAITS = STORY_PEOPLE.map(findPerson).filter((p): p is Person => Boolean(p?.photo));

function MiniTile({ tile, className }: { tile: StoryTile; className?: string }) {
  if (isPlaceholder(tile)) {
    return (
      <Link to={tile.href} className={cn("ss-reveal flex flex-col justify-end border border-dashed border-[#D9B25A]/60 bg-white/5 p-4", className)}>
        <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#D9B25A]">Photograph wanted</span>
        <span className="mt-1 font-display text-lg leading-tight text-[#F5F0E7]">{tile.label}</span>
      </Link>
    );
  }
  return (
    <Link to={tile.href ?? "#"} className={cn("ss-reveal relative block overflow-hidden bg-white/5", className)}>
      <img src={tile.src} alt={tile.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" style={{ objectPosition: tile.mobilePosition ?? tile.position }} />
      {tile.caption && (
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-2 pt-8 text-[10px] uppercase tracking-[0.16em] text-white/85">
          {tile.caption}
        </span>
      )}
    </Link>
  );
}

/** One scene of the stacked story (mobile, tablet and reduced motion). */
export function ScrollScene({ scene, children, tint }: { scene: StoryScene; children?: React.ReactNode; tint: string }) {
  return (
    <section id={`scene-${scene.id}`} aria-label={scene.name} className="ss-scene scroll-mt-16 relative overflow-hidden border-t border-white/5" style={{ background: tint }}>
      <div className="container-main relative py-20 sm:py-24">
        {children}
        <div className="ss-text mt-10">
          <SceneText scene={scene} className="[&_h2]:text-[clamp(2.2rem,8vw,3.4rem)]" />
        </div>
      </div>
    </section>
  );
}

/**
 * The story as a sequence of short scenes that reveal as they enter the
 * viewport: no pinning, no scroll hijacking. With reduced motion everything
 * is shown as it is.
 */
export default function StoryScenes({ animate }: { animate: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const [ARRIVAL, LAND, ROYAL, PEOPLE, CULTURE, FUTURE] = STORY_SCENES;

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || !animate) return;
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el);
      gsap.from(q(".ss1-line"), { yPercent: 110, duration: 1.2, ease: "expo.out", stagger: 0.1, delay: 0.1 });
      gsap.from(q(".ss-hero-bg"), { scale: 1.12, duration: 2.4, ease: "power2.out" });

      q(".ss-scene").forEach((scene) => {
        const s = gsap.utils.selector(scene);
        const tl = gsap.timeline({ scrollTrigger: { trigger: scene, start: "top 72%", once: true } });
        tl.from(s(".ss-reveal"), { clipPath: "inset(100% 0% 0% 0%)", y: 30, duration: 0.9, ease: "power3.out", stagger: 0.08 });
        tl.from(s(".ss-text > div > *"), { autoAlpha: 0, y: 24, duration: 0.7, ease: "power2.out", stagger: 0.07 }, 0.15);
        const lines = s(".hm-outline, .hm-route, .hm-contour-line");
        if (lines.length) {
          gsap.set(lines, { strokeDasharray: 1, strokeDashoffset: 1 });
          tl.to(s(".hm-outline"), { strokeDashoffset: 0, duration: 1.2, ease: "power1.inOut" }, 0);
          tl.to(s(".hm-contour-line"), { strokeDashoffset: 0, duration: 1, stagger: 0.1 }, 0.2);
          tl.from(s(".hm-town"), { scale: 0, opacity: 0, duration: 0.4, stagger: 0.06, ease: "back.out(2)" }, 0.6);
          tl.to(s(".hm-route"), { strokeDashoffset: 0, duration: 0.8, stagger: 0.06 }, 0.9);
        }
      });
    }, el);
    return () => ctx.revert();
  }, [animate]);

  return (
    <div ref={root} className="bg-[#0b1120] text-[#F5F0E7]">
      {/* 01 · Arrival */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden">
        <div className="ss-hero-bg absolute inset-x-0 top-0 h-[72svh] sm:h-[80svh]">
          <picture>
            <source media="(max-width: 767px)" srcSet="/images/hero/heritage-banner-portrait-680.webp" />
            <img
              src="/images/hero/heritage-banner-1200.webp"
              srcSet="/images/hero/heritage-banner-1200.webp 1200w, /images/hero/heritage-banner-1774.webp 1774w"
              sizes="100vw"
              alt={ARRIVAL.background.alt}
              {...({ fetchpriority: "high" } as Record<string, string>)}
              decoding="sync"
              className="h-full w-full object-cover"
              style={{ objectPosition: ARRIVAL.background.mobilePosition }}
            />
          </picture>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#0b112080_0%,transparent_20%,transparent_55%,#0b1120d9_82%,#0b1120_100%)]" />
        </div>
        {animate && <Atmosphere />}
        <div className="container-main relative pb-14 pt-[56svh] sm:pt-[62svh]">
          <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.32em] text-[#D9B25A]">
            <span className="h-px w-8 bg-[#D9B25A]" aria-hidden />
            {ARRIVAL.eyebrow}
          </p>
          <h1 id="hero-title" className="font-display text-[clamp(3rem,13vw,4.6rem)] font-medium leading-[0.92]">
            <span className="block overflow-hidden pb-1"><span className="ss1-line block">Discover</span></span>
            <span className="block overflow-hidden pb-1"><span className="ss1-line block italic text-[#D9B25A]">Ijebu-Igbo.</span></span>
          </h1>
          <p className="mt-4 font-display text-xl text-white/90">Our People. Our Heritage. Our Future.</p>
          <p className="mt-4 text-[15px] leading-relaxed text-white/70">{ARRIVAL.body}</p>
          <div className="mt-7 grid gap-3 sm:flex">
            <Link to={ARRIVAL.cta.to} className="inline-flex items-center justify-center gap-3 rounded-full bg-[#D9B25A] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#0b1120]">
              {ARRIVAL.cta.label} <ArrowRight size={15} aria-hidden />
            </Link>
            <a href="#scene-land" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/35 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em]">
              Discover Our Story <ArrowDown size={15} aria-hidden />
            </a>
          </div>
        </div>
      </section>

      {/* 02 · Land */}
      <ScrollScene scene={LAND} tint="radial-gradient(ellipse at 50% 30%, #18233a 0%, #0b1120 70%)">
        <div className="relative">
          <div className="ss-reveal absolute inset-0 -mx-5 opacity-25">
            <img src={LAND.background.src} alt="" loading="lazy" className="h-full w-full object-cover [filter:saturate(.5)_brightness(.6)]" style={{ objectPosition: LAND.background.mobilePosition }} />
          </div>
          <AnimatedHeritageMap className="relative" />
        </div>
      </ScrollScene>

      {/* 03 · Royal */}
      <ScrollScene scene={ROYAL} tint="radial-gradient(ellipse at 50% 30%, #1c2742 0%, #06080f 75%)">
        {ROYAL.tiles && !isPlaceholder(ROYAL.tiles[0]) && (
          <figure className="relative mx-auto max-w-sm">
            <span className="absolute -inset-3 border border-[#B8893A]/45" aria-hidden />
            <MiniTile tile={ROYAL.tiles[0]} className="aspect-[4/5]" />
          </figure>
        )}
      </ScrollScene>

      {/* 04 · People */}
      <ScrollScene scene={PEOPLE} tint="radial-gradient(ellipse at 50% 20%, #2a2420 0%, #0f0d0b 75%)">
        <ul className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none]">
          {PORTRAITS.map((p) => (
            <li key={p.slug} className="w-[42vw] max-w-[200px] shrink-0 snap-start">
              <Link to={p.canonical ?? `/people/profile/${p.slug}`} className="ss-reveal relative block aspect-[4/5] overflow-hidden bg-white/5">
                <img src={p.photo} alt={p.name} loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: p.photoPosition ?? "50% 20%" }} />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-2.5 pt-8 text-[11px] leading-snug text-white">{p.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </ScrollScene>

      {/* 05 · Culture */}
      <ScrollScene scene={CULTURE} tint="radial-gradient(ellipse at 50% 20%, #3a2a18 0%, #120c07 75%)">
        <div className="grid grid-cols-2 gap-3">
          {CULTURE.tiles?.map((t, i) => (
            <MiniTile key={i} tile={t} className={i === 0 ? "col-span-2 aspect-[4/3]" : "aspect-square"} />
          ))}
        </div>
      </ScrollScene>

      {/* 06 · Future */}
      <ScrollScene scene={FUTURE} tint="radial-gradient(ellipse at 50% 20%, #1b2a3a 0%, #0b1120 75%)">
        <div className="grid grid-cols-2 gap-3">
          {FUTURE.tiles?.map((t, i) => (
            <MiniTile key={i} tile={t} className={i === 0 ? "col-span-2 aspect-[16/10]" : "aspect-square"} />
          ))}
        </div>
      </ScrollScene>
    </div>
  );
}
