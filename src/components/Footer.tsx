import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { TOWNS } from "@/data/towns";

const EXPLORE = [
  { label: "Royalty & Obas", href: "/obas" },
  { label: "History", href: "/history" },
  { label: "Culture & Festivals", href: "/culture" },
  { label: "People & Leaders", href: "/people" },
  { label: "Places of Interest", href: "/tourism" },
  { label: "Gallery", href: "/gallery" },
  { label: "Heritage Library", href: "/blog" },
];

const ARCHIVE = [
  { label: "Contribute a record", href: "/contribute" },
  { label: "About the archive", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Frequently asked", href: "/blog?category=FAQ" },
];

export default function Footer() {
  return (
    <footer id="footer" className="grain relative bg-charcoal text-ivory safe-area-bottom">
      <div className="container-main relative z-10">
        {/* Signature */}
        <div className="grid gap-10 border-b border-white/10 py-16 lg:grid-cols-12 lg:items-end lg:py-20">
          <div className="lg:col-span-7">
            <p className="font-display text-[clamp(2.4rem,1.6rem+3.4vw,4.6rem)] font-medium italic leading-[1] text-gold-light">
              Ọmọ Alárè, ká gbé Ijebu Igbo ga.
            </p>
            <p className="mt-4 text-sm uppercase tracking-[0.26em] text-white/50">Together, we lift Ijebu-Igbo higher</p>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-[15px] leading-relaxed text-white/60 lg:ml-auto lg:max-w-sm">
              Hold a photograph, a document or a story that belongs in this archive?
            </p>
            <Link to="/contribute" className="btn-primary mt-6">
              Contribute to the archive <ArrowUpRight size={14} aria-hidden />
            </Link>
          </div>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 py-14 md:grid-cols-4 lg:grid-cols-12">
          <div className="col-span-2 md:col-span-4 lg:col-span-4">
            <Link to="/" className="flex items-center gap-3" aria-label="Ijebu-Igbo Heritage — home">
              <img src="/logo-tp.webp" alt="" width={48} height={48} className="h-12 w-12" loading="lazy" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-2xl font-semibold">Ijebu-Igbo</span>
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.34em] text-gold-light">Heritage</span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/55">
              Everything Ijebu-Igbo in one place: its royalty, towns, people, culture, food and places, past,
              present and future. Ijebu-North, Ogun State, Nigeria.
            </p>
          </div>

          <nav aria-label="The seven towns" className="lg:col-span-3">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-white/45">The Seven Towns</h2>
            <ul className="mt-5 space-y-1">
              {TOWNS.map((t) => (
                <li key={t.key}>
                  <Link to={t.slug} className="group inline-flex min-h-[36px] items-center gap-3 text-[15px] text-white/75 hover:text-gold-light">
                    <span className="w-7 text-[10px] tracking-[0.16em] text-gold">{t.numeral}</span>
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Explore" className="lg:col-span-3">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-white/45">Explore</h2>
            <ul className="mt-5 space-y-1">
              {EXPLORE.map((l) => (
                <li key={l.href}>
                  <Link to={l.href} className="inline-flex min-h-[36px] items-center text-[15px] text-white/75 hover:text-gold-light">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="The archive" className="col-span-2 md:col-span-1 lg:col-span-2">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-white/45">The Archive</h2>
            <ul className="mt-5 space-y-1">
              {ARCHIVE.map((l) => (
                <li key={l.href}>
                  <Link to={l.href} className="inline-flex min-h-[36px] items-center text-[15px] text-white/75 hover:text-gold-light">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} Ijebu-Igbo Heritage. All rights reserved.</p>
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
