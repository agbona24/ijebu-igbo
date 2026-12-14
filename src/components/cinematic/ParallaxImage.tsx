import { useLayoutEffect, useRef } from "react";
import { gsap } from "./gsap";
import { cn } from "@/lib/utils";

/**
 * An image that drifts slightly slower than the page inside its frame.
 * Scrubbed by ScrollTrigger; static when reduced motion is on.
 */
export default function ParallaxImage({
  src,
  alt,
  className,
  imgClassName,
  position,
  strength = 10,
  sizes,
  srcSet,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  position?: string;
  /** Total drift, in percent of the frame height. */
  strength?: number;
  sizes?: string;
  srcSet?: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    if (!frame.current || !img.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        img.current,
        { yPercent: -strength / 2 },
        { yPercent: strength / 2, ease: "none", scrollTrigger: { trigger: frame.current, start: "top bottom", end: "bottom top", scrub: true } },
      );
    }, frame);
    return () => ctx.revert();
  }, [strength]);

  return (
    <div ref={frame} className={cn("relative overflow-hidden", className)}>
      <img
        ref={img}
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={cn("absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover will-change-transform", imgClassName)}
        style={{ objectPosition: position }}
      />
    </div>
  );
}
