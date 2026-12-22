import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useLocation, useNavigate, useNavigationType, type Location } from "react-router-dom";
import { useLenis } from "@/components/SmoothScroll";

const PHOTO = "page-photo";
const STORE = "scroll-positions";

type ViewTransition = { finished: Promise<void> };
type TransitionDocument = Document & { startViewTransition?: (update: () => void) => ViewTransition };

const readPositions = (): Record<string, number> => {
  try {
    return JSON.parse(sessionStorage.getItem(STORE) ?? "{}");
  } catch {
    return {};
  }
};

const onScreen = (el: Element) => {
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;
};

/**
 * Moves between pages the way an app does:
 * - the current page stays up while the next one downloads;
 * - the change is a soft fade, and a tapped photo grows into the photo marked
 *   `data-page-photo` on the next page;
 * - going back returns to where the visitor was.
 *
 * Browsers without view transitions, and visitors who ask for reduced motion,
 * get an instant change.
 *
 * Returns the location to render and whether the next page is still loading.
 */
export function usePageTransition(prepare: (location: Location) => { redirect?: string; load?: Promise<unknown> }) {
  const location = useLocation();
  const type = useNavigationType();
  const navigate = useNavigate();
  const lenis = useLenis();
  const [shown, setShown] = useState(location);
  const [loading, setLoading] = useState(false);
  const tapped = useRef<{ img: HTMLElement; at: number } | null>(null);
  const positions = useRef(readPositions());
  const shownKey = useRef(location.key);
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;

  const scrollTo = (y: number) => {
    window.scrollTo({ top: y, behavior: "instant" });
    lenisRef.current?.scrollTo(y, { immediate: true, force: true });
  };

  // Remember how far down each visited page was.
  useEffect(() => {
    history.scrollRestoration = "manual";
    const initial = positions.current[shownKey.current];
    const t = initial ? window.setTimeout(() => scrollTo(initial), 60) : undefined;
    const onScroll = () => (positions.current[shownKey.current] = window.scrollY);
    const save = () => {
      try {
        sessionStorage.setItem(STORE, JSON.stringify(Object.fromEntries(Object.entries(positions.current).slice(-50))));
      } catch {
        /* Private mode: positions last until the page is reloaded. */
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pagehide", save);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pagehide", save);
    };
  }, []);

  // Note which photo was tapped, so it can grow into the next page.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href^="/"]');
      const img = link?.querySelector("img") ?? link?.closest("article, li")?.querySelector("img");
      tapped.current = img ? { img: img as HTMLElement, at: Date.now() } : null;
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useLayoutEffect(() => {
    if (location === shown) {
      setLoading(false);
      return;
    }
    // Filters and #anchors on the same page: nothing to animate.
    if (location.pathname === shown.pathname) {
      shownKey.current = location.key;
      setShown(location);
      return;
    }

    let cancelled = false;
    const target = type === "POP" ? positions.current[location.key] ?? 0 : 0;
    const swap = () => {
      shownKey.current = location.key;
      flushSync(() => {
        setLoading(false);
        setShown(location);
      });
      scrollTo(target);
    };

    const go = () => {
      if (cancelled) return;
      const doc = document as TransitionDocument;
      if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return swap();

      const from = tapped.current;
      const photo = from && Date.now() - from.at < 8000 && from.img.isConnected && onScreen(from.img) ? from.img : null;
      tapped.current = null;
      if (photo) photo.style.viewTransitionName = PHOTO;
      let next: HTMLElement | null = null;
      const transition = doc.startViewTransition(() => {
        if (photo) photo.style.viewTransitionName = "";
        swap();
        if (!photo) return;
        next = document.querySelector<HTMLElement>("[data-page-photo]");
        if (next && onScreen(next)) next.style.viewTransitionName = PHOTO;
      });
      transition.finished
        .catch(() => undefined)
        .then(() => {
          if (next) next.style.viewTransitionName = "";
        });
    };

    const { redirect, load: pending } = prepare(location);
    if (redirect) {
      navigate(redirect, { replace: true });
      return;
    }
    // React forbids flushSync inside an effect, so even an instant change waits a tick.
    if (!pending) {
      Promise.resolve().then(go);
    } else {
      const slow = window.setTimeout(() => !cancelled && setLoading(true), 150);
      pending
        .then(go, () => {
          // The page's file is gone after a new release: load the address afresh.
          if (!cancelled) window.location.reload();
        })
        .finally(() => window.clearTimeout(slow));
    }
    return () => {
      cancelled = true;
    };
    // `shown` only changes as a result of this effect.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  return { shown, loading };
}
