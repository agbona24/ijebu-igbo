import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, X } from "lucide-react";
import type { GalleryItem } from "@/data/gallery";
import { useState } from "react";

/**
 * Museum-style lightbox: full-screen viewing, captions, keyboard and swipe
 * navigation, and inline film playback for video records.
 */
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
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const touchX = useRef<number | null>(null);
  const item = index === null ? null : items[index];

  const prev = useCallback(() => index !== null && onIndex((index - 1 + items.length) % items.length), [index, items.length, onIndex]);
  const next = useCallback(() => index !== null && onIndex((index + 1) % items.length), [index, items.length, onIndex]);

  useEffect(() => {
    if (index === null) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previouslyFocused?.focus?.();
    };
  }, [index, onClose, prev, next]);

  useEffect(() => {
    const onFs = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) rootRef.current?.requestFullscreen?.().catch(() => undefined);
    else document.exitFullscreen?.().catch(() => undefined);
  };

  return (
    <AnimatePresence>
      {item && index !== null && (
        <motion.div
          ref={rootRef}
          role="dialog"
          aria-modal="true"
          aria-label={item.caption ?? item.alt}
          className="fixed inset-0 z-[80] flex flex-col bg-[#0d0c0b] text-ivory"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
            touchX.current = null;
          }}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <p className="text-[11px] uppercase tracking-[0.24em] text-white/55 tabular-nums">
              {index + 1} / {items.length} · <span className="text-gold-light">{item.category}</span>
            </p>
            <div className="flex items-center gap-1">
              <button type="button" onClick={toggleFullscreen} className="tap-target text-white/70 hover:text-white" aria-label={fullscreen ? "Exit full screen" : "View full screen"}>
                {fullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
              </button>
              <button ref={closeRef} type="button" onClick={onClose} className="tap-target text-white/70 hover:text-white" aria-label="Close viewer">
                <X size={22} />
              </button>
            </div>
          </div>

          {/* Stage */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={item.src}
                className="flex h-full w-full items-center justify-center"
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {item.video ? (
                  <video
                    key={item.video}
                    src={item.video}
                    poster={item.src}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    className="max-h-full max-w-full bg-black"
                    aria-label={item.alt}
                  />
                ) : (
                  <img src={item.src} alt={item.alt} className="max-h-full max-w-full object-contain" />
                )}
              </motion.div>
            </AnimatePresence>

            {items.length > 1 && (
              <>
                <button type="button" onClick={prev} className="absolute left-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/15 text-white/70 hover:border-accent hover:text-gold-light sm:flex" aria-label="Previous record">
                  <ChevronLeft size={20} />
                </button>
                <button type="button" onClick={next} className="absolute right-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/15 text-white/70 hover:border-accent hover:text-gold-light sm:flex" aria-label="Next record">
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>

          {/* Caption */}
          <div className="flex items-end justify-between gap-6 px-4 pb-5 pt-4 sm:px-6 sm:pb-7">
            <p className="max-w-3xl font-display text-lg leading-snug text-ivory sm:text-2xl">{item.caption ?? item.alt}</p>
            <div className="flex shrink-0 gap-2 sm:hidden">
              <button type="button" onClick={prev} className="tap-target border border-white/15" aria-label="Previous record"><ChevronLeft size={18} /></button>
              <button type="button" onClick={next} className="tap-target border border-white/15" aria-label="Next record"><ChevronRight size={18} /></button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
