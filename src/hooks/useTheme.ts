import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark";

const KEY = "theme";
const systemTheme = (): Theme =>
  typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
const savedTheme = (): Theme | null => {
  try {
    const t = localStorage.getItem(KEY);
    return t === "light" || t === "dark" ? t : null;
  } catch {
    return null;
  }
};

/**
 * Light/dark theme. index.html applies the class before first paint; this
 * hook keeps it in sync, remembers an explicit choice, and follows the system
 * setting until the visitor makes one.
 */
export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() =>
    typeof document !== "undefined" && document.documentElement.classList.contains("dark") ? "dark" : "light",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const on = () => !savedTheme() && setThemeState(systemTheme());
    mq.addEventListener("change", on);
    // Keep several open tabs in step.
    const onStorage = (e: StorageEvent) => e.key === KEY && setThemeState(savedTheme() ?? systemTheme());
    window.addEventListener("storage", onStorage);
    return () => {
      mq.removeEventListener("change", on);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const setTheme = useCallback((t: Theme) => {
    try {
      localStorage.setItem(KEY, t);
    } catch {
      /* private mode: the choice lasts for this page view */
    }
    setThemeState(t);
  }, []);

  const toggle = useCallback(() => setTheme(theme === "dark" ? "light" : "dark"), [theme, setTheme]);

  return { theme, setTheme, toggle };
}
