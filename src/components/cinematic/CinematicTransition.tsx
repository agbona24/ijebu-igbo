import { useLayoutEffect, useRef } from "react";
import { gsap } from "./gsap";
import { cn } from "@/lib/utils";

/**
 * The hand-off from the dark story into the page: the night fades into the
 * page colour while a gold line draws across, with an optional line of text.
 */
export default function CinematicTransition({ children, className }: { children?: React.ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ct-line",
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 60%", scrub: true } },
      );
      gsap.from(".ct-text", { autoAlpha: 0, y: 20, duration: 0.9, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 70%", once: true } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className={cn("relative bg-gradient-to-b from-[#0b1120] to-background pb-8 pt-24", className)}>
      <div className="container-main">
        <span className="ct-line block h-px w-full origin-left bg-gradient-to-r from-transparent via-[#B8893A] to-transparent" aria-hidden />
        {children && <div className="ct-text mx-auto mt-10 max-w-2xl text-center">{children}</div>}
      </div>
    </div>
  );
}
