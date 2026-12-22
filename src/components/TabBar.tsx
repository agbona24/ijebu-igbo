import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Crown, Home, MapPin, Search, Users, type LucideIcon } from "lucide-react";
import { OPEN_SEARCH } from "@/lib/events";
import { cn } from "@/lib/utils";

const TABS: { label: string; href: string; icon: LucideIcon; match: (path: string) => boolean }[] = [
  { label: "Home", href: "/", icon: Home, match: (p) => p === "/" },
  { label: "Towns", href: "/explore/towns", icon: MapPin, match: (p) => p === "/explore/towns" || p.startsWith("/towns/") },
  { label: "Obas", href: "/royal/obas", icon: Crown, match: (p) => p === "/royal" || p.startsWith("/royal/") },
  { label: "People", href: "/people", icon: Users, match: (p) => p === "/people" || p.startsWith("/people/") },
];

const TAB = "flex h-14 w-full flex-col items-center justify-center gap-1 text-[11px] font-medium transition-[color,transform] duration-200 active:scale-95";

const isField = (el: EventTarget | null) =>
  el instanceof HTMLElement && el.matches("textarea, select, input:not([type=checkbox]):not([type=radio])");

/** Thumb-reach navigation on phones. The full menu stays in the header. */
export default function TabBar() {
  const { pathname } = useLocation();
  const [typing, setTyping] = useState(false);

  // Step aside for the on-screen keyboard. Coming back waits until the finger is
  // lifted: tapping a button under the form ends typing first, and a bar that
  // reappeared at once would sit under the finger and swallow the tap.
  useEffect(() => {
    let timer = 0;
    let pressed = false;
    const later = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (!pressed && !isField(document.activeElement)) setTyping(false);
      }, 300);
    };
    const onIn = (e: FocusEvent) => isField(e.target) && setTyping(true);
    const onDown = () => (pressed = true);
    const onUp = () => {
      pressed = false;
      later();
    };
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", later);
    window.addEventListener("pointerdown", onDown, true);
    window.addEventListener("pointerup", onUp, true);
    window.addEventListener("pointercancel", onUp, true);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", later);
      window.removeEventListener("pointerdown", onDown, true);
      window.removeEventListener("pointerup", onUp, true);
      window.removeEventListener("pointercancel", onUp, true);
    };
  }, []);

  return (
    <nav
      aria-label="Quick navigation"
      className={cn(
        "tab-bar fixed inset-x-0 bottom-0 z-[45] border-t border-white/10 bg-royal/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden print:hidden",
        typing && "hidden",
      )}
    >
      <ul className="grid grid-cols-5">
        {TABS.map((t) => {
          const on = t.match(pathname);
          return (
            <li key={t.href}>
              <Link
                to={t.href}
                aria-current={pathname === t.href ? "page" : undefined}
                onClick={(e) => {
                  // Tapping the tab you are on goes back to the top, as in other apps.
                  if (pathname !== t.href) return;
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={cn(TAB, on ? "text-gold-light" : "text-white/65")}
              >
                <t.icon size={21} strokeWidth={on ? 2 : 1.6} aria-hidden />
                {t.label}
              </Link>
            </li>
          );
        })}
        <li>
          <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_SEARCH))} className={cn(TAB, "text-white/65")}>
            <Search size={21} strokeWidth={1.6} aria-hidden />
            Search
          </button>
        </li>
      </ul>
    </nav>
  );
}
