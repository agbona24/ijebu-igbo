import { useSyncExternalStore } from "react";

type InstallEvent = Event & { prompt: () => Promise<void> };

let saved: InstallEvent | null = null;
const listeners = new Set<() => void>();
const changed = (e: InstallEvent | null) => {
  saved = e;
  listeners.forEach((l) => l());
};

if (typeof window !== "undefined") {
  // The browser offers this once, early on: keep it until the visitor asks to install.
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    changed(e as InstallEvent);
  });
  window.addEventListener("appinstalled", () => changed(null));
}

const installed = () =>
  window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;

const isApple = () =>
  /iphone|ipad|ipod/i.test(navigator.userAgent) || (/macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

/**
 * How this visitor can install the site: `prompt` (the browser shows its own
 * dialog), `steps` (iPhone and iPad, by hand) or null (installed, or unsupported).
 */
export function useInstall() {
  const event = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => saved,
    () => null,
  );
  const way = installed() ? null : event ? "prompt" : isApple() ? "steps" : null;
  const install = async () => {
    if (!event) return;
    await event.prompt();
    // Each offer can be used only once.
    changed(null);
  };
  return { way, install } as const;
}
