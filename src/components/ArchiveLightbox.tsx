import { lazy, Suspense, useMemo } from "react";
import type { GalleryItem } from "@/data/gallery";

const PhotoViewer = lazy(() => import("@/components/PhotoViewer"));

/** The gallery's viewer: photographs with captions, and films played in place. */
export default function ArchiveLightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const slides = useMemo(
    () =>
      items.map((item) => {
        const description = item.caption ?? item.alt;
        return item.video
          ? { type: "video" as const, poster: item.src, description, sources: [{ src: item.video, type: "video/mp4" }] }
          : { src: item.src, alt: item.alt, description };
      }),
    [items],
  );
  if (index === null) return null;
  return (
    <Suspense fallback={null}>
      <PhotoViewer open slides={slides} index={index} onClose={onClose} onIndex={onIndex} />
    </Suspense>
  );
}
