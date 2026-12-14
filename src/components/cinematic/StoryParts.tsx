import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { StoryScene } from "@/data/story";
import { cn } from "@/lib/utils";

/** Scene words: eyebrow, serif headline, body, optional category chips and a link. */
export function SceneText({ scene, className, as: Tag = "h2" }: { scene: StoryScene; className?: string; as?: "h1" | "h2" }) {
  return (
    <div className={className}>
      <p className="mb-5 flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.34em] text-[#D9B25A]">
        <span className="tabular-nums text-white/45">{scene.number}</span>
        <span className="h-px w-8 bg-[#D9B25A]/70" aria-hidden />
        {scene.eyebrow}
      </p>
      <Tag className="font-display text-[clamp(2.6rem,4.6vw,5rem)] font-medium leading-[0.98] tracking-[-0.01em] text-[#F5F0E7]">
        {scene.title}
      </Tag>
      <p className="mt-6 max-w-[30rem] text-[15px] leading-relaxed text-white/70">{scene.body}</p>
      {scene.chips && (
        <ul className="mt-6 flex max-w-[32rem] flex-wrap gap-2">
          {scene.chips.map((c) => (
            <li key={c.label}>
              <Link to={c.to} className="inline-flex rounded-full border border-white/20 px-3.5 py-1.5 text-xs text-white/80 transition-colors hover:border-[#D9B25A] hover:text-[#D9B25A]">
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
      <Link to={scene.cta.to} className="group mt-8 inline-flex items-center gap-3 border-b border-[#D9B25A]/60 pb-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#F5F0E7] hover:text-[#D9B25A]">
        {scene.cta.label} <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden />
      </Link>
    </div>
  );
}

const MOTES = Array.from({ length: 14 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  top: (i * 53 + 7) % 100,
  size: 2 + (i % 3),
  delay: (i * 1.7) % 9,
  duration: 14 + (i % 5) * 3,
}));

/** Low-cost atmosphere: drifting motes and slow light rays, CSS only. */
export function Atmosphere({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      <div className="story-rays absolute -right-[20%] -top-[30%] h-[140%] w-[90%] opacity-50" />
      {MOTES.map((m, i) => (
        <span
          key={i}
          className="story-mote absolute rounded-full bg-[#F3D89A]"
          style={{
            left: `${m.left}%`,
            top: `${m.top}%`,
            width: m.size,
            height: m.size,
            animationDelay: `-${m.delay}s`,
            animationDuration: `${m.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
