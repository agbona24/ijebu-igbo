import InstallApp from "@/components/InstallApp";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Mail, MessageCircle, MapPin } from "lucide-react";
import { TOWNS } from "@/data/towns";
import { findSection, navPages } from "@/lib/sitemap";
import { NEWSLETTER_ENABLED, SITE_CONTACT, SOCIAL_LINKS, whatsappLink } from "@/config/site";
import { useLang } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

type FLink = { label: string; href: string };

const pagesOf = (key: string): FLink[] => navPages(findSection(`/${key}`)!).map((p) => ({ label: p.title, href: p.path }));

const COLUMNS: { title: string; links: FLink[] }[] = [
  {
    title: "Explore",
    links: [...pagesOf("explore"), ...TOWNS.map((t) => ({ label: t.name, href: t.slug }))],
  },
  {
    title: "Heritage",
    links: [...pagesOf("heritage"), { label: "The Obas", href: "/royal/obas" }, { label: "The Orimolusi", href: "/royal/orimolusi" }, { label: "Royal history", href: "/royal/history" }],
  },
  {
    title: "People",
    links: [
      { label: "People directory", href: "/people" },
      { label: "Heroes & Legends", href: "/people/heroes" },
      { label: "Politicians", href: "/people/politicians" },
      { label: "Traditional rulers", href: "/people/traditional-rulers" },
      { label: "Academics & Scholars", href: "/people/academics" },
      { label: "Women of Impact", href: "/people/women-of-impact" },
      { label: "Diaspora", href: "/people/diaspora" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Heritage Library", href: "/library" },
      ...pagesOf("library"),
      { label: "News", href: "/news" },
      { label: "Events", href: "/events" },
      { label: "Gallery", href: "/gallery" },
      { label: "Videos", href: "/videos" },
      { label: "Frequently asked", href: "/library?category=FAQ" },
    ],
  },
  {
    title: "Get Involved",
    links: [
      { label: "Contribute to Heritage", href: "/contribute" },
      { label: "Suggest a person", href: "/contact?topic=contribution&type=person" },
      { label: "Send photographs", href: "/contact?topic=contribution&type=photographs" },
      { label: "Suggest a correction", href: "/contact?topic=contribution&type=corrections" },
      { label: "Mission & vision", href: "/about/mission" },
      { label: "Editorial policy", href: "/about/editorial-policy" },
      { label: "Contributors", href: "/about/contributors" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function Footer() {
  const { lang, setLang } = useLang();
  /** Phones: the link columns are collapsed, one open at a time. */
  const [openCol, setOpenCol] = useState<string | null>(null);
  return (
    <footer id="footer" className="grain relative bg-charcoal text-ivory tab-bar-space md:pb-[env(safe-area-inset-bottom)]">
      <div className="container-main relative z-10">
        {/* Signature */}
        <div className="grid gap-8 border-b border-white/10 py-10 sm:gap-10 sm:py-16 lg:grid-cols-12 lg:items-end lg:py-20">
          <div className="min-w-0 lg:col-span-7">
            <p className="font-display text-[clamp(1.9rem,1.1rem+3.4vw,4.6rem)] font-medium italic leading-[1.05] text-gold-light [text-wrap:balance] sm:leading-[1]">
              Ọmọ Alárè, ká gbé Ijebu Igbo ga.
            </p>
            <p className="mt-3 text-xs uppercase sm:mt-4 sm:text-sm tracking-[0.26em] text-white/50">Together, we lift Ijebu-Igbo higher</p>
          </div>
          <div className="min-w-0 lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-white/45">Newsletter</p>
            <form className="mt-4 flex gap-2" onSubmit={(e) => e.preventDefault()} aria-describedby="newsletter-note">
              <label htmlFor="footer-email" className="sr-only">Email address</label>
              <input
                id="footer-email"
                type="email"
                placeholder="Your email address"
                disabled={!NEWSLETTER_ENABLED}
                className="h-12 min-w-0 flex-1 border border-white/15 bg-white/5 px-4 text-sm text-ivory placeholder:text-white/35 disabled:cursor-not-allowed disabled:opacity-60"
              />
              <button type="submit" disabled={!NEWSLETTER_ENABLED} className="btn-primary h-12 shrink-0 !px-5 disabled:cursor-not-allowed disabled:opacity-60">
                Subscribe
              </button>
            </form>
            <p id="newsletter-note" className="mt-3 text-xs text-white/45">
              {NEWSLETTER_ENABLED ? "News, events and new records, about once a month." : "Email updates are coming soon."}
            </p>
          </div>
        </div>

        {/* Brand + columns */}
        <div className="grid grid-cols-1 gap-x-6 pb-0 pt-9 md:grid-cols-3 md:pb-14 md:gap-y-12 md:py-14 lg:grid-cols-[1.5fr_repeat(5,minmax(0,1fr))] lg:gap-x-8">
          <div className="mb-8 md:col-span-3 md:mb-0 lg:col-span-1">
            <Link to="/" className="flex items-center gap-3" aria-label="Ijebu-Igbo Heritage — home">
              <img src="/logo-tp.webp" alt="" width={48} height={48} className="h-12 w-12" loading="lazy" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-2xl font-semibold">Ijebu-Igbo</span>
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.34em] text-gold-light">Heritage</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm sm:mt-6 text-sm leading-relaxed text-white/55">
              A digital encyclopedia, cultural archive and discovery platform for everything Ijebu-Igbo: its royalty,
              towns, people, culture, food and places, past, present and future.
            </p>
            <ul className="mt-4 space-y-2 sm:mt-6 text-sm text-white/60">
              <li className="flex gap-2">
                <MapPin size={15} className="mt-0.5 shrink-0 text-gold" aria-hidden />
                {SITE_CONTACT.address}
              </li>
              <li className="flex gap-2">
                <Mail size={15} className="mt-0.5 shrink-0 text-gold" aria-hidden />
                {SITE_CONTACT.email ? (
                  <a href={`mailto:${SITE_CONTACT.email}`} className="hover:text-gold-light">{SITE_CONTACT.email}</a>
                ) : (
                  <Link to="/contact" className="hover:text-gold-light">Write to us</Link>
                )}
              </li>
              {SITE_CONTACT.whatsapp && (
                <li className="flex gap-2">
                  <MessageCircle size={15} className="mt-0.5 shrink-0 text-gold" aria-hidden />
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">WhatsApp {SITE_CONTACT.whatsapp}</a>
                </li>
              )}
            </ul>
            <InstallApp className="mt-5 inline-flex min-h-[44px] items-center gap-2 border border-white/20 px-4 text-sm text-ivory hover:border-accent hover:text-gold-light" />
            <div className="mt-5 sm:mt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-white/45">Follow</p>
              {SOCIAL_LINKS.length ? (
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                  {SOCIAL_LINKS.map((s) => (
                    <li key={s.href}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-sm text-white/75 hover:text-gold-light">{s.label}</a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-white/45">Social channels coming soon.</p>
              )}
            </div>
          </div>

          {COLUMNS.map((col, i) => (
            <nav key={col.title} aria-label={col.title} className="border-t border-white/10 md:border-0">
              <h2 className="hidden font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-white/45 md:block">{col.title}</h2>
              <button
                type="button"
                onClick={() => setOpenCol((c) => (c === col.title ? null : col.title))}
                aria-expanded={openCol === col.title}
                aria-controls={`footer-col-${i}`}
                className="flex min-h-[52px] w-full items-center justify-between font-display text-lg text-ivory md:hidden"
              >
                {col.title}
                <ChevronDown size={18} className={cn("text-white/60 transition-transform duration-300", openCol === col.title && "rotate-180")} aria-hidden />
              </button>
              <ul
                id={`footer-col-${i}`}
                className={cn("grid-cols-2 gap-x-4 pb-4 md:mt-5 md:block md:space-y-0.5 md:pb-0", openCol === col.title ? "grid" : "hidden")}
              >
                {col.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link to={l.href} className="inline-flex min-h-[44px] items-center text-[14px] leading-snug md:min-h-[32px] text-white/75 hover:text-gold-light">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} Ijebu-Igbo Heritage. All rights reserved.</p>
          <div className="flex items-center gap-2" role="group" aria-label="Language">
            {(["en", "yo"] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={cn("min-h-[40px] border px-4 py-1.5 text-[11px] md:min-h-0 md:px-3 font-semibold tracking-[0.16em]", lang === l ? "border-accent text-gold-light" : "border-white/15 text-white/55 hover:text-white")}
              >
                {l === "en" ? "English" : "Yorùbá"}
              </button>
            ))}
          </div>
          <p>
            Site by{" "}
            <a href="https://harzotech.com" target="_blank" rel="noopener noreferrer" className="text-white/80 underline decoration-[hsl(var(--gold)/0.6)] underline-offset-2 hover:text-gold-light">
              Harzo Tech
            </a>
            {" — "}
            <a href="https://azeezagbona.com" target="_blank" rel="noopener noreferrer" className="text-white/80 underline decoration-[hsl(var(--gold)/0.6)] underline-offset-2 hover:text-gold-light">
              Azeez Agbona
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
