import Viewer, { type Slide } from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Video from "yet-another-react-lightbox/plugins/video";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/plugins/counter.css";

export interface PhotoViewerProps {
  slides: Slide[];
  index: number;
  open: boolean;
  onClose: () => void;
  onIndex?: (i: number) => void;
}

/**
 * Full-screen photo and film viewer: swipe between items, pinch or double-tap
 * to zoom, pull down to close. Loaded only when a photo is first opened.
 */
export default function PhotoViewer({ slides, index, open, onClose, onIndex }: PhotoViewerProps) {
  const single = slides.length < 2;
  return (
    <Viewer
      className="photo-viewer"
      open={open}
      close={onClose}
      index={index}
      slides={slides}
      plugins={single ? [Captions, Fullscreen, Video, Zoom] : [Captions, Counter, Fullscreen, Video, Zoom]}
      on={{ view: ({ index: i }) => onIndex?.(i) }}
      carousel={{ finite: single, padding: 0, spacing: "10%", preload: 1 }}
      controller={{ closeOnPullDown: true }}
      zoom={{ maxZoomPixelRatio: 3 }}
      video={{ autoPlay: true, playsInline: true, controls: true, preload: "metadata" }}
      captions={{ descriptionTextAlign: "center" }}
      render={single ? { buttonPrev: () => null, buttonNext: () => null } : undefined}
    />
  );
}
