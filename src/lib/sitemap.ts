import sitemap from "@/config/sitemap.json";

/**
 * Typed access to src/config/sitemap.json: the site's sections, pages and
 * redirects. The same file drives the menus, footer, routes, section pages and
 * the prerender script, so a page is added in one place.
 */

export type Block =
  | { type: "articles"; slugs?: string[]; categories?: string[]; title?: string; limit?: number }
  | { type: "places"; categories?: string[]; ids?: string[]; title?: string }
  | { type: "people"; categories?: string[]; slugs?: string[]; title?: string }
  | { type: "gallery"; groups?: string[]; title?: string }
  | { type: "towns"; title?: string }
  | { type: "links"; title?: string; items: { label: string; to: string; note?: string }[] }
  | { type: "empty"; title: string; body: string; contribute?: string; needs?: string[] }
  | { type: "kings"; title?: string }
  | { type: "projects"; title?: string }
  | { type: "videos"; title?: string }
  | { type: "credits"; title?: string };

export interface SitePage {
  path: string;
  title: string;
  nav?: boolean;
  note?: string;
  intro?: string;
  component?: string;
  redirect?: string;
  blocks?: Block[];
}

export interface Section {
  key: string;
  label: string;
  title: string;
  path: string;
  tagline: string;
  pillar?: string;
  image: string;
  intro: string;
  component?: string;
  pages?: SitePage[];
}

export const SECTIONS = sitemap.sections as unknown as Section[];
export const REDIRECTS = sitemap.redirects as Record<string, string>;
export const PATTERN_REDIRECTS = sitemap.patternRedirects as { from: string; to: string }[];

/** Every page of every section (redirect-only pages excluded). */
export const PAGES: (SitePage & { section: Section })[] = SECTIONS.flatMap((s) =>
  (s.pages ?? []).filter((p) => !p.redirect).map((p) => ({ ...p, section: s })),
);

export const findSection = (path: string) => SECTIONS.find((s) => s.path === path);
export const findPage = (path: string) => PAGES.find((p) => p.path === path);

/** The section a URL belongs to, by its own path or one of its pages. */
export function sectionOf(pathname: string): Section | undefined {
  const page = PAGES.find((p) => pathname === p.path || pathname.startsWith(`${p.path}/`));
  if (page) return page.section;
  return SECTIONS.find((s) => pathname === s.path || pathname.startsWith(`${s.path}/`));
}

/** Pages a section lists in menus, in sitemap order. */
export const navPages = (s: Section) => (s.pages ?? []).filter((p) => p.nav && !p.redirect);

/** Title and description for a path that has no hand-written entry in seo.json. */
export function sitemapMeta(path: string): { title: string; description: string; image?: string } | undefined {
  const s = findSection(path);
  if (s) return { title: `${s.title} | Ijebu-Igbo Heritage`, description: s.intro, image: s.image };
  const p = findPage(path);
  if (p) return { title: `${p.title} | ${p.section.title} | Ijebu-Igbo Heritage`, description: p.intro ?? p.section.intro, image: p.section.image };
  return undefined;
}
