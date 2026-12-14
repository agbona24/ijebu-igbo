import { useEffect, useState } from "react";

export type StoryMode = "desktop" | "mobile" | "reduced";

const DESKTOP = "(min-width: 1024px)";
const REDUCED = "(prefers-reduced-motion: reduce)";

function current(): StoryMode {
  if (typeof window === "undefined" || !window.matchMedia) return "reduced";
  if (window.matchMedia(REDUCED).matches) return "reduced";
  return window.matchMedia(DESKTOP).matches ? "desktop" : "mobile";
}

/**
 * Which version of the story to render: the pinned desktop sequence, the
 * shorter mobile scenes, or the static reduced-motion version.
 */
export function useStoryMode(): StoryMode {
  const [mode, setMode] = useState<StoryMode>(current);
  useEffect(() => {
    const queries = [window.matchMedia(DESKTOP), window.matchMedia(REDUCED)];
    const update = () => setMode(current());
    queries.forEach((q) => q.addEventListener("change", update));
    return () => queries.forEach((q) => q.removeEventListener("change", update));
  }, []);
  return mode;
}
