import { lazy, Suspense, useCallback, useMemo, useState } from "react";
import { Expand } from "lucide-react";

const PhotoViewer = lazy(() => import("@/components/PhotoViewer"));

export interface LightboxImage {
  src: string;
  alt: string;
}

export function useLightbox() {
  const [index, setIndex] = useState<number | null>(null);
  const open = useCallback((i: number) => setIndex(i), []);
  const close = useCallback(() => setIndex(null), []);
  return { index, open, close };
}

export function ZoomableImage({
  src, alt, className = "w-full h-full", imgClassName = "w-full h-full object-cover", onClick,
}: {
  src: string; alt: string; className?: string; imgClassName?: string; onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative block text-left cursor-zoom-in focus:outline-none ${className}`}
    >
      <img src={src} alt={alt} className={imgClassName} />
      <span className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none">
        <Expand size={20} className="text-white drop-shadow-lg" />
      </span>
    </button>
  );
}

/** Photos of one page, opened at `index`; closed while it is null. */
export default function Lightbox({
  images, index, onClose,
}: {
  images: LightboxImage[]; index: number | null; onClose: () => void;
}) {
  const slides = useMemo(() => images.map((i) => ({ src: i.src, alt: i.alt, description: i.alt })), [images]);
  if (index === null) return null;
  return (
    <Suspense fallback={null}>
      <PhotoViewer open slides={slides} index={index} onClose={onClose} />
    </Suspense>
  );
}
