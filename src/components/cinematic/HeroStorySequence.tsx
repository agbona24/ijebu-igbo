import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight } from "lucide-react";
import { gsap, ScrollTrigger } from "./gsap";
import AnimatedHeritageMap from "./AnimatedHeritageMap";
import { Atmosphere, SceneText } from "./StoryParts";
import { STORY_PEOPLE, STORY_SCENES, isPlaceholder, type StoryTile } from "@/data/story";
import { findPerson, type Person } from "@/data/people";
import { useLenis } from "@/components/SmoothScroll";
import { cn } from "@/lib/utils";

const [ARRIVAL, LAND, ROYAL, PEOPLE, CULTURE, FUTURE] = STORY_SCENES;
const PORTRAITS = STORY_PEOPLE.map(findPerson).filter((p): p is Person => Boolean(p?.photo));

/** Scroll distance of the pinned story, in viewport heights. */
const LENGTH = 5.6;
/** Where each scene sits on the timeline (timeline units, total 7). */
const SCENE_AT = [0, 1.15, 2.95, 4.05, 5.05, 6.05];
const TOTAL = 7;

function Tile({ tile, className, armed }: { tile: StoryTile; className?: string; armed: boolean }) {
  if (isPlaceholder(tile)) {
    return (
      <Link
        to={tile.href}
        className={cn(
          "flex h-full w-full flex-col justify-end border border-dashed border-[#D9B25A]/60 bg-[#0b1120]/70 p-5 text-left backdrop-blur-sm",
          className,
        )}
      >
        <span className="text-[9px] font-semibold uppercase tracking-[0.26em] text-[#D9B25A]">Photograph wanted</span>
        <span className="mt-1 font-display text-xl leading-tight text-[#F5F0E7]">{tile.label}</span>
        <span className="mt-1 text-xs text-white/55">{tile.note}</span>
      </Link>
    );
  }
  return (
    <Link to={tile.href ?? "#"} className={cn("group relative block h-full w-full overflow-hidden bg-[#121a2b]", className)}>
      <img
        src={armed ? tile.src : undefined}
        alt={tile.alt}
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        style={{ objectPosition: tile.position }}
      />
      {tile.caption && (
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-10 text-[11px] uppercase tracking-[0.18em] text-white/85">
          {tile.caption}
        </span>
      )}
    </Link>
  );
}

/**
 * Desktop story: one pinned stage whose layers cross-fade, mask and draw as
 * the visitor scrolls through six scenes. Scrubbed by ScrollTrigger; the
 * page scrolls normally (no hijacking) and all triggers are cleaned up.
 */
export default function HeroStorySequence() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  // Later scenes load their photographs once the visitor starts scrolling (or the page is idle).
  const [armed, setArmed] = useState(false);
  const lenis = useLenis();
  const trigger = useRef<ScrollTrigger | null>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el);
      gsap.set(q(".hm-outline, .hm-route, .hm-contour-line"), { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(q(".hm-town"), { scale: 0, opacity: 0 });
      gsap.set(q(".hm-label"), { opacity: 0 });
      gsap.set(q(".s-text-land > *, .s-text-royal > *, .s-text-people > *, .s-text-culture > *, .s-text-future > *"), { autoAlpha: 0 });

      // Scene 1 opening, on load (not tied to scroll).
      gsap.from(q(".s1-line"), { yPercent: 110, duration: 1.4, ease: "expo.out", stagger: 0.12, delay: 0.15 });
      gsap.from(q(".s1-fade"), { y: 18, autoAlpha: 0, duration: 1.1, ease: "power3.out", stagger: 0.1, delay: 0.7 });

      const tl = gsap.timeline({ defaults: { ease: "none" } });
      const out = (sel: string, at: number) => tl.to(q(sel), { autoAlpha: 0, y: -50, duration: 0.3, ease: "power1.in" }, at);
      const into = (sel: string, at: number) =>
        tl.fromTo(q(sel), { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out", stagger: 0.05 }, at);

      // 1 · Arrival: slow push-in, then the land rises through it.
      tl.to(q(".s-arrival-bg"), { scale: 1.16, duration: 1.3 }, 0);
      out(".s-text-arrival", 0.55);
      tl.to(q(".s-cue"), { autoAlpha: 0, duration: 0.2 }, 0.1);
      tl.fromTo(q(".s-land-bg"), { autoAlpha: 0, scale: 1.18 }, { autoAlpha: 1, scale: 1, duration: 0.6 }, 0.8);
      tl.to(q(".s-arrival-bg"), { autoAlpha: 0, duration: 0.5 }, 0.95);

      // 2 · The land: the map draws itself, towns light, routes connect.
      tl.fromTo(q(".s-map"), { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 0.4 }, 1.0);
      tl.to(q(".hm-outline"), { strokeDashoffset: 0, duration: 0.6 }, 1.05);
      tl.to(q(".hm-contour-line"), { strokeDashoffset: 0, duration: 0.6, stagger: 0.08 }, 1.15);
      tl.to(q(".hm-town"), { scale: 1, opacity: 1, duration: 0.25, stagger: 0.05, ease: "back.out(2)" }, 1.45);
      tl.to(q(".hm-label"), { opacity: 1, duration: 0.25, stagger: 0.02 }, 1.6);
      tl.to(q(".hm-route"), { strokeDashoffset: 0, duration: 0.45, stagger: 0.05 }, 1.7);
      into(".s-text-land > *", 1.25);
      tl.to(q(".s-land-bg"), { scale: 1.08, duration: 1.6 }, 1.4);
      out(".s-text-land", 2.55);
      tl.to(q(".s-map"), { autoAlpha: 0, scale: 1.06, duration: 0.35 }, 2.6);

      // 3 · Royal institution: a dark iris opens, the portrait is unveiled.
      tl.fromTo(q(".s-royal-bg"), { clipPath: "circle(0% at 72% 50%)" }, { clipPath: "circle(140% at 72% 50%)", duration: 0.6, ease: "power2.inOut" }, 2.7);
      tl.fromTo(q(".s-portrait-img"), { clipPath: "inset(100% 0% 0% 0%)", scale: 1.15 }, { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 0.55, ease: "power3.out" }, 3.0);
      tl.fromTo(q(".s-orn"), { scaleX: 0 }, { scaleX: 1, duration: 0.4, stagger: 0.08, ease: "power2.out" }, 3.15);
      tl.fromTo(q(".s-frame"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 3.2);
      tl.fromTo(q(".s-palace"), { yPercent: 6, scale: 1.12 }, { yPercent: -6, scale: 1.02, duration: 1.3 }, 2.8);
      tl.fromTo(q(".s-portrait"), { yPercent: 6 }, { yPercent: -4, duration: 1.3 }, 2.9);
      into(".s-text-royal > *", 3.1);
      out(".s-text-royal", 3.75);
      tl.to(q(".s-portrait"), { autoAlpha: 0, xPercent: 8, duration: 0.35 }, 3.8);

      // 4 · People: portraits arrive in a staggered procession.
      tl.fromTo(q(".s-people-bg"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 }, 3.85);
      tl.fromTo(
        q(".s-person"),
        { autoAlpha: 0, y: 90, scale: 0.92 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.4, stagger: 0.06, ease: "power3.out" },
        3.95,
      );
      tl.to(q(".s-people-col-a"), { yPercent: -8, duration: 1.1 }, 3.95);
      tl.to(q(".s-people-col-b"), { yPercent: 6, duration: 1.1 }, 3.95);
      into(".s-text-people > *", 4.1);
      out(".s-text-people", 4.75);
      tl.to(q(".s-person"), { autoAlpha: 0, y: -60, duration: 0.3, stagger: 0.02 }, 4.75);

      // 5 · Culture: photographs open like curtains.
      tl.fromTo(q(".s-culture-bg"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 }, 4.85);
      tl.fromTo(
        q(".s-ctile"),
        { clipPath: "inset(0% 50% 0% 50%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.4, stagger: 0.09, ease: "power3.inOut" },
        4.95,
      );
      tl.fromTo(q(".s-ctile img"), { scale: 1.25 }, { scale: 1, duration: 0.8, stagger: 0.09 }, 4.95);
      into(".s-text-culture > *", 5.1);
      out(".s-text-culture", 5.75);
      tl.to(q(".s-ctile"), { clipPath: "inset(0% 0% 100% 0%)", duration: 0.3, stagger: 0.04 }, 5.75);

      // 6 · Future: the present day, rising from below.
      tl.fromTo(q(".s-future-bg"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 }, 5.85);
      tl.fromTo(
        q(".s-ftile"),
        { clipPath: "inset(100% 0% 0% 0%)", y: 40 },
        { clipPath: "inset(0% 0% 0% 0%)", y: 0, duration: 0.4, stagger: 0.07, ease: "power3.out" },
        5.95,
      );
      into(".s-text-future > *", 6.1);
      tl.to(q(".s-outro"), { autoAlpha: 1, duration: 0.35 }, 6.65);
      tl.to({}, { duration: 0.01 }, TOTAL);

      trigger.current = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: () => `+=${window.innerHeight * LENGTH}`,
        pin: true,
        scrub: 0.8,
        animation: tl,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (self.progress > 0) setArmed(true);
          const t = self.progress * TOTAL;
          let idx = 0;
          SCENE_AT.forEach((at, i) => {
            if (t >= at - 0.2) idx = i;
          });
          setActive((prev) => (prev === idx ? prev : idx));
        },
      });
    }, el);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const idle = window.setTimeout(() => setArmed(true), 4000);
    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(idle);
      trigger.current = null;
      ctx.revert();
    };
  }, []);

  // Keep ScrollTrigger in step with Lenis smooth scrolling.
  useLayoutEffect(() => {
    if (!lenis) return;
    const update = () => ScrollTrigger.update();
    lenis.on("scroll", update);
    return () => lenis.off("scroll", update);
  }, [lenis]);

  const goTo = (i: number) => {
    const st = trigger.current;
    if (!st) return;
    const y = st.start + ((SCENE_AT[i] + 0.35) / TOTAL) * (st.end - st.start);
    if (lenis) lenis.scrollTo(y, { duration: 1.4 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section ref={root} aria-labelledby="hero-title" className="relative h-[100svh] overflow-hidden bg-[#0b1120] text-[#F5F0E7]">
      {/* ── Backgrounds ───────────────────────────── */}
      <div className="s-arrival-bg absolute inset-0 will-change-transform" style={{ transformOrigin: "60% 32%" }}>
        <img
          src={ARRIVAL.background.src}
          srcSet="/images/hero/heritage-banner-1200.webp 1200w, /images/hero/heritage-banner-1774.webp 1774w"
          sizes="106vw"
          alt={ARRIVAL.background.alt}
          {...({ fetchpriority: "high" } as Record<string, string>)}
          decoding="sync"
          className="h-full w-full object-cover"
          style={{ objectPosition: ARRIVAL.background.position }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b1120f0_0%,#0b1120b0_34%,#0b112020_64%,transparent_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#0b112066_0%,transparent_30%,transparent_70%,#0b1120cc_100%)]" />
      </div>

      <div className="s-land-bg invisible absolute inset-0 will-change-transform">
        <img src={armed ? LAND.background.src : undefined} alt="" className="h-full w-full object-cover [filter:saturate(.55)_brightness(.42)_contrast(1.05)]" style={{ objectPosition: LAND.background.position }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_50%,#0b112033_0%,#0b1120d9_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b1120f2_0%,#0b112080_45%,transparent_100%)]" />
      </div>

      <div className="s-map invisible absolute right-[4vw] top-1/2 w-[min(50vw,760px)] -translate-y-1/2">
        <AnimatedHeritageMap />
      </div>

      <div className="s-royal-bg absolute inset-0" style={{ clipPath: "circle(0% at 72% 50%)" }}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_45%,#1c2742_0%,#0b1120_55%,#06080f_100%)]" />
        <div className="s-palace absolute inset-0 opacity-[0.16] [filter:grayscale(.4)_blur(2px)]">
          <img src={armed ? ROYAL.background.src : undefined} alt="" className="h-full w-full object-cover" style={{ objectPosition: ROYAL.background.position }} />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b1120f5_0%,#0b112099_45%,transparent_100%)]" />

        <div className="absolute right-[9vw] top-1/2 h-[72vh] w-[calc(72vh*0.8)] -translate-y-1/2">
        <figure className="s-portrait relative h-full w-full">
          <span className="s-frame absolute -inset-4 border border-[#B8893A]/50" aria-hidden />
          <span className="s-frame absolute -inset-8 border border-[#B8893A]/20" aria-hidden />
          <span className="s-orn absolute -left-16 top-10 h-px w-24 origin-right bg-gradient-to-l from-[#D9B25A] to-transparent" aria-hidden />
          <span className="s-orn absolute -right-16 bottom-14 h-px w-24 origin-left bg-gradient-to-r from-[#D9B25A] to-transparent" aria-hidden />
          <span className="s-orn absolute -bottom-10 left-1/2 h-px w-40 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#D9B25A] to-transparent" aria-hidden />
          {ROYAL.tiles && !isPlaceholder(ROYAL.tiles[0]) && (
            <Link to={ROYAL.tiles[0].href ?? "/royal"} className="block h-full w-full">
              <img
                src={armed ? ROYAL.tiles[0].src : undefined}
                srcSet={armed ? "/images/hero/orimolusi-portrait-800.webp 800w, /images/hero/orimolusi-portrait-1200.webp 1200w" : undefined}
                sizes="40vw"
                alt={ROYAL.tiles[0].alt}
                className="s-portrait-img h-full w-full object-cover"
                style={{ objectPosition: ROYAL.tiles[0].position, clipPath: "inset(100% 0 0 0)" }}
              />
            </Link>
          )}
          {ROYAL.tiles && !isPlaceholder(ROYAL.tiles[0]) && (
            <figcaption className="s-frame absolute -top-16 left-0 right-0 text-center text-[11px] uppercase tracking-[0.22em] text-white/60">
              {ROYAL.tiles[0].caption}
            </figcaption>
          )}
        </figure>
        </div>
      </div>

      <div className="s-people-bg invisible absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,#2a2420_0%,#14110f_60%,#0b0a09_100%)]">
        <div className="absolute right-[5vw] top-0 flex h-full w-[48vw] gap-5 overflow-hidden py-[12vh]">
          {[0, 1, 2].map((col) => (
            <div key={col} className={cn("flex flex-1 flex-col gap-5", col === 1 ? "s-people-col-b mt-[14vh]" : "s-people-col-a")}>
              {PORTRAITS.filter((_, i) => i % 3 === col).map((p) => (
                <Link key={p.slug} to={p.canonical ?? `/people/profile/${p.slug}`} className="s-person group relative block aspect-[4/5] overflow-hidden bg-[#1d1a17]">
                  <img src={armed ? p.photo : undefined} alt={p.name} className="h-full w-full object-cover grayscale-[25%] transition duration-700 group-hover:grayscale-0" style={{ objectPosition: p.photoPosition ?? "50% 20%" }} />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-3 pt-10 text-xs leading-snug text-white/90">{p.name}</span>
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#14110ff7_0%,#14110fcc_38%,transparent_62%)]" />
      </div>

      <div className="s-culture-bg invisible absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,#3a2a18_0%,#160f09_65%)]">
        <div className="absolute right-[5vw] top-1/2 grid h-[74vh] w-[48vw] -translate-y-1/2 grid-flow-dense grid-cols-6 grid-rows-6 gap-4">
          {CULTURE.tiles?.map((t, i) => (
            <div
              key={i}
              className={cn(
                "s-ctile overflow-hidden",
                ["col-span-3 row-span-4", "col-span-3 row-span-3", "col-span-3 row-span-3", "col-span-3 row-span-2"][i],
              )}
            >
              <Tile tile={t} armed={armed} />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#160f09f7_0%,#160f09cc_38%,transparent_62%)]" />
      </div>

      <div className="s-future-bg invisible absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,#1b2a3a_0%,#0b1120_70%)]">
        <div className="absolute right-[5vw] top-1/2 grid h-[74vh] w-[48vw] -translate-y-1/2 grid-cols-6 grid-rows-6 gap-4">
          {FUTURE.tiles?.map((t, i) => (
            <div
              key={i}
              className={cn(
                "s-ftile overflow-hidden",
                ["col-span-4 row-span-4", "col-span-2 row-span-3", "col-span-2 row-span-3", "col-span-2 row-span-2", "col-span-2 row-span-2"][i],
              )}
            >
              <Tile tile={t} armed={armed} />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b1120f7_0%,#0b1120cc_38%,transparent_62%)]" />
      </div>

      <Atmosphere className="s-atmos" />

      {/* ── Words ─────────────────────────────────── */}
      <div className="container-main pointer-events-none absolute inset-0 flex items-center">
        <div className="relative w-full max-w-[min(34rem,40vw)] [&>*]:pointer-events-auto">
          <div className="s-text-arrival">
            <p className="s1-fade mb-6 flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.34em] text-[#D9B25A]">
              <span className="h-px w-10 bg-[#D9B25A]" aria-hidden />
              {ARRIVAL.eyebrow}
            </p>
            <h1 id="hero-title" className="font-display text-[clamp(3.4rem,6.4vw,7rem)] font-medium leading-[0.92] tracking-[-0.01em]">
              <span className="block overflow-hidden pb-2"><span className="s1-line block">Discover</span></span>
              <span className="block overflow-hidden pb-2"><span className="s1-line block italic text-[#D9B25A]">Ijebu-Igbo.</span></span>
            </h1>
            <p className="s1-fade mt-6 font-display text-[1.55rem] leading-snug text-white/90">Our People. Our Heritage. Our Future.</p>
            <p className="mt-5 max-w-[30rem] text-[15px] leading-relaxed text-white/70">{ARRIVAL.body}</p>
            <div className="s1-fade mt-9 flex flex-wrap gap-3">
              <Link to={ARRIVAL.cta.to} className="inline-flex items-center gap-3 rounded-full bg-[#D9B25A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#0b1120] transition-colors hover:bg-[#F5F0E7]">
                {ARRIVAL.cta.label} <ArrowRight size={16} aria-hidden />
              </Link>
              <button type="button" onClick={() => goTo(1)} className="inline-flex items-center gap-3 rounded-full border border-white/35 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.24em] text-white transition-colors hover:border-[#D9B25A] hover:text-[#D9B25A]">
                Discover Our Story <ArrowDown size={16} aria-hidden />
              </button>
            </div>
          </div>
          <SceneText scene={LAND} className="s-text-land absolute inset-x-0 top-1/2 -translate-y-1/2" />
          <SceneText scene={ROYAL} className="s-text-royal absolute inset-x-0 top-1/2 -translate-y-1/2" />
          <SceneText scene={PEOPLE} className="s-text-people absolute inset-x-0 top-1/2 -translate-y-1/2" />
          <SceneText scene={CULTURE} className="s-text-culture absolute inset-x-0 top-1/2 -translate-y-1/2" />
          <SceneText scene={FUTURE} className="s-text-future absolute inset-x-0 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* ── Scene rail ───────────────────────────── */}
      <nav aria-label="Story scenes" className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2">
        <ol className="flex items-center gap-1 rounded-full border border-white/10 bg-[#0b1120]/55 px-2 py-1.5 backdrop-blur-md">
          {STORY_SCENES.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-current={active === i ? "step" : undefined}
                className={cn(
                  "flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors",
                  active === i ? "bg-[#D9B25A] text-[#0b1120]" : "text-white/55 hover:text-white",
                )}
              >
                {s.number}
                <span className={cn(active === i ? "inline" : "hidden 2xl:inline")}>{s.name}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <div className="s-cue pointer-events-none absolute bottom-24 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/50">
        Scroll
        <span className="h-10 w-px animate-pulse bg-gradient-to-b from-[#D9B25A] to-transparent" aria-hidden />
      </div>

      <div className="s-outro pointer-events-none invisible absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#0b1120]" aria-hidden />
    </section>
  );
}
