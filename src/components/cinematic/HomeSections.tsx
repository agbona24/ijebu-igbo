import CinematicTransition from "./CinematicTransition";
import DiscoveryCards from "./DiscoveryCards";
import TownsExplorer from "./TownsExplorer";
import PeopleShowcase from "./PeopleShowcase";
import HeritageTimeline from "./HeritageTimeline";
import PlacesShowcase from "./PlacesShowcase";
import OrimolusiFeature from "@/components/home/OrimolusiFeature";
import SevenObas from "@/components/home/SevenObas";
import CultureFestivals from "@/components/home/CultureFestivals";
import LibraryTeaser from "@/components/home/LibraryTeaser";
import ContributeSection from "@/components/home/ContributeSection";
import FAQ from "@/components/FAQ";

/** Everything after the story: sections A to I, loaded as their own chunk. */
export default function HomeSections() {
  return (
    <>
      <CinematicTransition>
        <p className="font-display text-[clamp(1.6rem,3vw,2.4rem)] italic leading-snug text-foreground">
          The land, the towns, the throne, the people, the culture and the future: the whole story lives here.
        </p>
      </CinematicTransition>
      <DiscoveryCards />
      <TownsExplorer />
      <PeopleShowcase />
      <OrimolusiFeature />
      <SevenObas />
      <HeritageTimeline />
      <CultureFestivals />
      <PlacesShowcase />
      <LibraryTeaser />
      <ContributeSection />
      <FAQ />
    </>
  );
}
