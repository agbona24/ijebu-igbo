import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Town } from "@/data/towns";

/** Calls to action shown in every town page header. */
export default function TownHeroLinks({ town }: { town: Town }) {
  return (
    <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:gap-8">
      <Link to={`/royal/obas/${town.oba.slug}`} className="btn-primary">
        The {town.oba.title}'s profile <ArrowRight size={15} aria-hidden />
      </Link>
      <Link to={`/gallery?town=${town.key}`} className="link-gold self-start py-2 text-ivory hover:text-gold-light sm:self-auto">
        Photographs of {town.name}
      </Link>
    </div>
  );
}
