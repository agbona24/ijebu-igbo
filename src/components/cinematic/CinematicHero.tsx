import { useStoryMode } from "./useStoryMode";
import HeroStorySequence from "./HeroStorySequence";
import StoryScenes from "./StoryScenes";

/**
 * The homepage opening. Desktop gets the pinned six-scene sequence; phones,
 * tablets and reduced-motion visitors get the same story as short stacked
 * scenes (animated on phones, static with reduced motion).
 */
export default function CinematicHero() {
  const mode = useStoryMode();
  return mode === "desktop" ? <HeroStorySequence /> : <StoryScenes animate={mode === "mobile"} />;
}
