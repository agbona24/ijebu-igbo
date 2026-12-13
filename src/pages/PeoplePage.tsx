import TopicHub from "@/components/site/TopicHub";
import { PEOPLE_SHELVES } from "@/data/topics";

export default function PeoplePage() {
  return (
    <TopicHub
      path="/people"
      eyebrow="People & Leaders"
      title={<>The people of Ijebu-Igbo</>}
      intro="The founders remembered in oral history, the traders and farmers of the seven towns, chiefs and women leaders, schools, and the sons and daughters who have made their name at home and abroad."
      crumbs={[{ label: "People & Leaders" }]}
      backdrop="/images/oke-sopen/obada-market.webp"
      shelves={PEOPLE_SHELVES}
    />
  );
}
