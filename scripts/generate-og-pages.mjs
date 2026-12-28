/**
 * Post-build pre-rendering: writes a static index.html for every route with the
 * correct <title>, meta description, canonical, Open Graph and Twitter tags, so
 * social crawlers (WhatsApp, Facebook, Twitter) and search engines see the right
 * metadata WITHOUT running JavaScript. Also generates sitemap.xml.
 *
 * Runs automatically via: "build": "vite build && node scripts/generate-og-pages.mjs"
 *
 * Route metadata comes from src/config/seo.json (single source of truth shared
 * with the in-app <Seo> component). Blog post pages pull title/excerpt/image
 * from src/data/blogPosts.ts.
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createServer } from "vite";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");

const seo = JSON.parse(fs.readFileSync(path.join(ROOT, "src/config/seo.json"), "utf-8"));
const { siteName, siteUrl, defaultImage, routes } = seo;

// The site's data modules (TypeScript) are loaded through Vite so this script
// reads exactly what the app renders: the sitemap, people and articles.
const vite = await createServer({ root: ROOT, logLevel: "error", server: { middlewareMode: true }, appType: "custom" });
const { SECTIONS, PAGES, REDIRECTS, PATTERN_REDIRECTS, sitemapMeta } = await vite.ssrLoadModule("/src/lib/sitemap.ts");
const { PEOPLE, PEOPLE_CATEGORIES } = await vite.ssrLoadModule("/src/data/people.ts");
const { BLOG_POSTS } = await vite.ssrLoadModule("/src/data/blogPosts.ts");
const { TOWNS } = await vite.ssrLoadModule("/src/data/towns.ts");
const { kings } = await vite.ssrLoadModule("/src/data/kings.ts");
await vite.close();

// ── Base HTML shell ───────────────────────────────────────────────────────────
const indexHtml = fs.readFileSync(path.join(DIST, "index.html"), "utf-8");

function escape(str) {
  return (str ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function setMeta(html, property, content) {
  const escaped = escape(content);
  const attrRe = new RegExp(
    `(<meta\\s+(?:name|property)="${property.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"[^>]*content=")[^"]*(")`
  );
  if (attrRe.test(html)) return html.replace(attrRe, `$1${escaped}$2`);
  return html.replace("</head>", `  <meta property="${property}" content="${escaped}" />\n</head>`);
}

function setTitle(html, title) {
  return html.replace(/<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`);
}

function setCanonical(html, url) {
  const linkRe = /(<link\s+rel="canonical"\s+href=")[^"]*(")/;
  if (linkRe.test(html)) return html.replace(linkRe, `$1${escape(url)}$2`);
  return html.replace("</head>", `  <link rel="canonical" href="${escape(url)}" />\n</head>`);
}

/**
 * WhatsApp and some other apps often show no thumbnail for WebP, so each share
 * image gets a JPEG copy under dist/share, made here at build time.
 */
const shareImages = new Map();
function shareImage(image) {
  const src = image || defaultImage;
  if (src.startsWith("http")) return Promise.resolve({ url: src });
  if (!shareImages.has(src)) {
    const out = `/share${src.replace(/\.\w+$/, "")}.jpg`;
    const file = path.join(DIST, out);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    shareImages.set(src, sharp(path.join(DIST, src))
      .resize({ width: 1200, withoutEnlargement: true })
      .flatten({ background: "#ffffff" })
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(file)
      .then(({ width, height }) => ({ url: `${siteUrl}${out}`, width, height })));
  }
  return shareImages.get(src);
}

function buildHtml({ title, description, image, url, type = "website" }) {
  let html = indexHtml;
  // The hero preload only helps the homepage; drop it elsewhere.
  if (url !== siteUrl) html = html.replace(/\s*<!-- Hero imagery[\s\S]*?imagesizes="[^"]*" \/>/, "");
  const img = image.url;
  html = setTitle(html, title);
  html = setCanonical(html, url);
  html = setMeta(html, "description", description);
  html = setMeta(html, "og:title", title);
  html = setMeta(html, "og:description", description);
  html = setMeta(html, "og:image", img);
  if (image.width) {
    html = setMeta(html, "og:image:type", "image/jpeg");
    html = setMeta(html, "og:image:width", String(image.width));
    html = setMeta(html, "og:image:height", String(image.height));
  }
  html = setMeta(html, "og:url", url);
  html = setMeta(html, "og:type", type);
  html = setMeta(html, "og:site_name", siteName);
  html = setMeta(html, "twitter:card", "summary_large_image");
  html = setMeta(html, "twitter:title", title);
  html = setMeta(html, "twitter:description", description);
  html = setMeta(html, "twitter:image", img);
  return html;
}

function writeRoute(routePath, html) {
  if (routePath === "/") {
    fs.writeFileSync(path.join(DIST, "index.html"), html);
  } else {
    const dir = path.join(DIST, routePath.replace(/^\//, ""));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), html);
  }
}

const sitemapUrls = [];
function addSitemap(routePath, priority = "0.7") {
  sitemapUrls.push({ loc: `${siteUrl}${routePath === "/" ? "" : routePath}`, priority });
}

const written = new Set();
const pending = [];
function page(routePath, meta, { priority, type = "website" } = {}) {
  if (written.has(routePath)) return;
  written.add(routePath);
  const url = `${siteUrl}${routePath === "/" ? "" : routePath}`;
  pending.push(shareImage(meta.image).then((image) =>
    writeRoute(routePath, buildHtml({ title: meta.title, description: meta.description, image, url, type }))));
  addSitemap(routePath, priority ?? (routePath === "/" ? "1.0" : routePath.split("/").length > 2 ? "0.8" : "0.9"));
}

/** A static page at an old address that forwards to the new one (search engines follow the canonical). */
function redirectPage(from, to) {
  if (written.has(from)) return;
  written.add(from);
  const url = `${siteUrl}${to}`;
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved | ${escape(siteName)}</title>` +
    `<link rel="canonical" href="${escape(url)}"><meta name="robots" content="noindex,follow">` +
    `<meta http-equiv="refresh" content="0; url=${escape(to)}">` +
    `<script>location.replace(${JSON.stringify(to)} + location.search + location.hash)</script></head>` +
    `<body><p>This page has moved to <a href="${escape(to)}">${escape(url)}</a>.</p></body></html>`;
  const dir = path.join(DIST, from.replace(/^\//, ""));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
}

// ── 1. Hand-written routes (seo.json), then every section and page in the sitemap
let staticCount = 0;
for (const [routePath, meta] of Object.entries(routes)) {
  page(routePath, meta, { type: routePath.startsWith("/royal/obas/") || routePath.startsWith("/royal/orimolusi/") ? "profile" : "website" });
  staticCount++;
}
for (const s of SECTIONS) { page(s.path, routes[s.path] ?? sitemapMeta(s.path), { priority: "0.9" }); staticCount++; }
for (const p of PAGES) { page(p.path, routes[p.path] ?? sitemapMeta(p.path), { priority: "0.8" }); staticCount++; }
for (const t of TOWNS) page(t.slug, routes[t.slug] ?? { title: `${t.name} | Ijebu-Igbo Heritage`, description: t.tagline });
for (const k of kings) {
  const r = `/royal/orimolusi/${k.slug}`;
  page(r, routes[r] ?? { title: `${k.name} | The Orimolusi | Ijebu-Igbo Heritage`, description: k.subtitle ?? "", image: k.photo }, { type: "profile" });
}

// ── 2. People directory: category pages and profiles
const peopleSection = SECTIONS.find((s) => s.key === "people");
for (const c of PEOPLE_CATEGORIES) {
  page(`/people/${c.key}`, { title: `${c.label} | People of Ijebu-Igbo`, description: `${c.note}. Part of the People of Ijebu-Igbo directory.`, image: peopleSection.image }, { priority: "0.7" });
}
let peopleCount = 0;
for (const p of PEOPLE) {
  if (p.canonical) continue;
  page(`/people/profile/${p.slug}`, { title: `${p.name} | People of Ijebu-Igbo`, description: p.summary, image: p.photo ?? peopleSection.image }, { priority: "0.6", type: "profile" });
  peopleCount++;
}
console.log(`  ✓  /people (${PEOPLE_CATEGORIES.length} categories, ${peopleCount} profiles)`);

// ── 3. Library articles
let blogCount = 0;
for (const post of BLOG_POSTS) {
  page(`/library/${post.slug}`, { title: `${post.title} | Ijebu-Igbo Heritage`, description: post.excerpt ?? "", image: post.image ?? defaultImage }, { priority: "0.6", type: "article" });
  blogCount++;
}
console.log(`  ✓  /library (${blogCount} articles pre-rendered)`);

// ── 4. Old addresses forward to the new ones
let redirectCount = 0;
for (const [from, to] of Object.entries(REDIRECTS)) { redirectPage(from, to); redirectCount++; }
const expand = { "/obas/:slug": TOWNS.map((t) => t.oba.slug), "/heritage/orimolusi/:slug": kings.map((k) => k.slug), "/blog/:slug": BLOG_POSTS.map((p) => p.slug) };
for (const r of PATTERN_REDIRECTS) {
  for (const slug of expand[r.from] ?? []) { redirectPage(r.from.replace(":slug", slug), r.to.replace(":slug", slug)); redirectCount++; }
}
console.log(`  ✓  ${redirectCount} redirect pages for old addresses`);

await Promise.all(pending);
console.log(`  ✓  ${shareImages.size} share images (JPEG)`);

// ── 5. sitemap.xml ────────────────────────────────────────────────────────────
const today = new Date().toISOString().slice(0, 10);
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  sitemapUrls
    .map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`)
    .join("\n") +
  `\n</urlset>\n`;
fs.writeFileSync(path.join(DIST, "sitemap.xml"), sitemap);

console.log(`\nPre-rendered ${staticCount} static routes.`);
console.log(`sitemap.xml: ${sitemapUrls.length} URLs.`);
