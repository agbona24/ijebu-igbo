import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import SearchModal from "@/components/SearchModal";
import { useLang } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

type NavItem = { label: string; href: string; match: (path: string) => boolean };

const TOWN_PATHS = ["/towns", "/oke-sopen", "/ojowo", "/atikori", "/oke-agbo", "/japara", "/imope-ijebu", "/aparaki"];

export const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "/", match: (p) => p === "/" },
  { label: "Our Heritage", href: "/heritage", match: (p) => p === "/heritage" || p === "/about" },
  { label: "Seven Towns", href: "/towns", match: (p) => TOWN_PATHS.includes(p) },
  { label: "The Obas", href: "/obas", match: (p) => p.startsWith("/obas") || p.startsWith("/heritage/orimolusi") },
  { label: "History & Culture", href: "/history", match: (p) => p.startsWith("/history") || p === "/tourism" },
  { label: "Gallery", href: "/gallery", match: (p) => p.startsWith("/gallery") },
  { label: "Heritage Library", href: "/blog", match: (p) => p.startsWith("/blog") },
];

const SECONDARY_LINKS = [
  { label: "Visit Ijebu-Igbo", href: "/tourism" },
  { label: "About the Archive", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/**
 * Sticky navigation.
 * - `overlay`: transparent over a dark hero until the page scrolls.
 * - After scrolling it settles into a solid royal-black bar with a gold hairline.
 */
export default function Navbar({ overlay = false }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { lang, setLang } = useLang();
  const { pathname } = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll, move focus into the menu, close on Escape, restore focus on close.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => firstLinkRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const button = menuButtonRef.current;
    return () => {
      document.body.style.overflow = "";
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      button?.focus();
    };
  }, [open]);

  const solid = !overlay || scrolled || open;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-royal"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 safe-area-top transition-[background-color,border-color,backdrop-filter] duration-500 ease-weighted",
          solid
            ? "bg-royal/95 backdrop-blur-md border-b border-[hsl(var(--gold)/0.22)]"
            : "bg-gradient-to-b from-black/50 to-transparent border-b border-transparent",
        )}
      >
        <div
          className={cn(
            "container-main flex items-center justify-between gap-6 transition-[height] duration-500 ease-weighted",
            solid && scrolled ? "h-16" : "h-16 md:h-20",
          )}
        >
          {/* Brand */}
          <Link to="/" className="group flex items-center gap-3 shrink-0" aria-label="Ijebu-Igbo Heritage — home">
            <img src="/logo-tp.webp" alt="" width={44} height={44} className="h-10 w-10 md:h-11 md:w-11" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.2rem] font-semibold text-[hsl(var(--ivory))] tracking-wide">Ijebu-Igbo</span>
              <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.34em] text-gold-light">Heritage</span>
            </span>
          </Link>

          {/* Desktop links */}
          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((l) => {
                const active = l.match(pathname);
                return (
                  <li key={l.href}>
                    <Link
                      to={l.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative py-2 text-[13px] font-medium tracking-wide transition-colors",
                        active ? "text-[hsl(var(--ivory))]" : "text-white/65 hover:text-white",
                      )}
                    >
                      {l.label}
                      <span
                        className={cn(
                          "absolute -bottom-0.5 left-0 h-px bg-accent transition-all duration-500 ease-weighted",
                          active ? "w-full" : "w-0",
                        )}
                        aria-hidden
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "yo" : "en")}
              className="hidden sm:flex tap-target text-[11px] font-semibold tracking-[0.18em] text-white/70 hover:text-white"
              aria-label={lang === "en" ? "Switch language to Yoruba" : "Switch language to English"}
            >
              <span className={lang === "en" ? "text-white" : "opacity-50"}>EN</span>
              <span className="mx-1.5 opacity-30">/</span>
              <span className={lang === "yo" ? "text-white" : "opacity-50"}>YO</span>
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="tap-target text-white/75 hover:text-white transition-colors"
              aria-label="Search the archive"
            >
              <Search size={19} strokeWidth={1.6} />
            </button>
            <Link
              to="/contribute"
              className={cn(
                "hidden md:inline-flex items-center gap-2 ml-2 h-10 px-4 border text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors",
                pathname === "/contribute"
                  ? "border-accent bg-accent text-royal"
                  : "border-[hsl(var(--gold)/0.6)] text-gold-light hover:bg-accent hover:text-royal",
              )}
            >
              Contribute <ArrowUpRight size={13} aria-hidden />
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="xl:hidden tap-target text-white -mr-2"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X size={24} strokeWidth={1.6} /> : <Menu size={24} strokeWidth={1.6} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen menu (mobile & tablet) */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-royal grain xl:hidden overflow-y-auto"
          >
            <div className="container-main relative z-10 flex min-h-full flex-col pt-24 pb-10 safe-area-bottom">
              <nav aria-label="Mobile primary">
                <ol className="border-t border-white/10">
                  {NAV_LINKS.map((l, i) => {
                    const active = l.match(pathname);
                    return (
                      <motion.li
                        key={l.href}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 + i * 0.04, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="border-b border-white/10"
                      >
                        <Link
                          ref={i === 0 ? firstLinkRef : undefined}
                          to={l.href}
                          aria-current={active ? "page" : undefined}
                          className="flex items-baseline gap-4 py-4 min-h-[56px]"
                        >
                          <span className="w-6 text-[11px] font-semibold tracking-[0.2em] text-gold-light tabular-nums">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={cn(
                              "font-display text-[1.9rem] leading-none",
                              active ? "text-gold-light italic" : "text-[hsl(var(--ivory))]",
                            )}
                          >
                            {l.label}
                          </span>
                        </Link>
                      </motion.li>
                    );
                  })}
                </ol>
              </nav>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                {SECONDARY_LINKS.map((l) => (
                  <Link key={l.href} to={l.href} className="text-sm text-white/60 hover:text-white py-2">
                    {l.label}
                  </Link>
                ))}
              </div>

              <div className="mt-auto pt-10 grid gap-3">
                <Link to="/contribute" className="btn-primary w-full">
                  Contribute to the archive <ArrowUpRight size={14} aria-hidden />
                </Link>
                <button
                  type="button"
                  onClick={() => setLang(lang === "en" ? "yo" : "en")}
                  className="btn-outline-light w-full"
                >
                  Language: {lang === "en" ? "English" : "Yorùbá"}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchModal open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
