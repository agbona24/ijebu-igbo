import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, MapPin, Plus } from "lucide-react";
import type { Block } from "@/lib/sitemap";
import { BLOG_POSTS, type BlogPost } from "@/data/blogPosts";
import { PLACES, type Place } from "@/data/places";
import { PEOPLE, personHref, categoryLabel, type Person } from "@/data/people";
import { ARCHIVE } from "@/data/gallery";
import { TOWNS } from "@/data/towns";
import { kings } from "@/data/kings";
import { ArticleCard } from "@/components/site/TopicShelf";
import { Img, Reveal } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

/**
 * Renders the content blocks a page declares in src/config/sitemap.json.
 * Every block draws on records already on the site; a block with nothing to
 * show renders nothing, and the page's "empty" blocks say what is missing.
 */

export const GALLERY_GROUPS: Record<string, { label: string; categories: string[] }> = {
  royalty: { label: "Royalty", categories: ["Royal personalities", "Royal ceremonies"] },
  festivals: { label: "Festivals", categories: ["Cultural festivals"] },
  landmarks: { label: "Landmarks", categories: ["Historical landmarks"] },
  institutions: { label: "Institutions", categories: ["Traditional institutions"] },
  events: { label: "Events", categories: ["Community events"] },
  places: { label: "Places", categories: ["Town places"] },
  archive: { label: "Archive", categories: ["Historical photographs", "Archive"] },
};

export function resolveArticles(b: { slugs?: string[]; categories?: string[]; limit?: number }): BlogPost[] {
  const bySlug = (b.slugs ?? []).map((s) => BLOG_POSTS.find((p) => p.slug === s)).filter(Boolean) as BlogPost[];
  const byCat = b.categories ? BLOG_POSTS.filter((p) => b.categories!.includes(p.category) && !bySlug.includes(p)) : [];
  const all = [...bySlug, ...byCat];
  return b.limit ? all.slice(0, b.limit) : all;
}

export function resolvePlaces(b: { ids?: string[]; categories?: string[] }): Place[] {
  if (b.ids) return b.ids.map((id) => PLACES.find((p) => p.id === id)).filter(Boolean) as Place[];
  if (b.categories) return PLACES.filter((p) => b.categories!.includes(p.category));
  return PLACES;
}

export function resolvePeople(b: { slugs?: string[]; categories?: string[] }): Person[] {
  if (b.slugs) return b.slugs.map((s) => PEOPLE.find((p) => p.slug === s)).filter(Boolean) as Person[];
  if (b.categories) return PEOPLE.filter((p) => p.categories.some((c) => b.categories!.includes(c)));
  return PEOPLE;
}

/** Does this block have anything to show? Used to skip empty headers. */
export function blockHasContent(b: Block): boolean {
  switch (b.type) {
    case "articles":
      return resolveArticles(b).length > 0;
    case "places":
      return resolvePlaces(b).length > 0;
    case "people":
      return resolvePeople(b).length > 0;
    case "gallery":
      return galleryItems(b.groups).length > 0;
    case "videos":
      return ARCHIVE.some((i) => i.video);
    case "credits":
      return false;
    default:
      return true;
  }
}

const galleryItems = (groups?: string[]) => {
  const cats = groups ? groups.flatMap((g) => GALLERY_GROUPS[g]?.categories ?? []) : null;
  return ARCHIVE.filter((i) => !i.video && (!cats || cats.includes(i.category)));
};

function BlockHeading({ title, count, action }: { title?: string; count?: number; action?: { to: string; label: string } }) {
  if (!title) return null;
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-x-4 gap-y-2 sm:mb-8 sm:gap-4 border-t border-foreground/15 pt-6">
      <h2 className="font-display text-[1.45rem] font-semibold leading-tight text-foreground sm:text-[2rem]">
        {title}
        {count !== undefined && <span className="ml-3 align-middle text-sm font-normal text-muted-foreground">{count}</span>}
      </h2>
      {action && (
        <Link to={action.to} className="link-gold text-sm text-foreground">
          {action.label} <ArrowRight size={14} aria-hidden />
        </Link>
      )}
    </div>
  );
}

export function PlaceCard({ place }: { place: Place }) {
  const more = place.article ? `/library/${place.article}` : place.href;
  return (
    <article className="group flex h-full border border-border bg-card sm:flex-col">
      <Link to={more} className="block w-[34%] shrink-0 overflow-hidden bg-surface sm:aspect-[4/3] sm:w-auto" tabIndex={-1} aria-hidden>
        <Img src={place.image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-ink">
          {place.category} · <Link to={place.href} className="hover:underline">{place.town}</Link>
        </p>
        <h3 className="mt-1 font-display text-[1.1rem] leading-tight text-foreground sm:mt-2 sm:text-xl">
          <Link to={more} className="hover:text-gold-ink">{place.name}</Link>
        </h3>
        {place.description && <p className="mt-2 line-clamp-2 text-sm sm:line-clamp-3 leading-relaxed text-muted-foreground">{place.description}</p>}
        <div className="mt-auto flex items-center gap-4 pt-4 text-[11px] font-semibold uppercase tracking-[0.18em]">
          <Link to={more} className="text-foreground hover:text-gold-ink">Learn more</Link>
          {place.mapQuery && (
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
            >
              <MapPin size={12} aria-hidden /> Map
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function PersonCard({ person }: { person: Person }) {
  return (
    <Link to={personHref(person)} className="group flex h-full flex-col border border-border bg-card transition-colors hover:border-[hsl(var(--gold)/0.6)]">
      <div className="aspect-[4/5] overflow-hidden bg-surface">
        {person.photo ? (
          <Img
            src={person.photo}
            alt={person.name}
            position={person.photoPosition ?? "50% 20%"}
            className="h-full w-full object-cover grayscale-[15%] transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-royal font-display text-5xl text-gold-light" aria-hidden>
            {person.name.replace(/^((Oba|Chief|Engr\.|Otunba|Prof\.|Dr\.|Princess|Olori|Late)\s+)+/, "").charAt(0)}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-ink">
          <span className="hidden sm:inline">{categoryLabel(person.categories[0])} · </span>{person.town}
        </p>
        <h3 className="mt-1 font-display text-[1.05rem] leading-tight text-foreground group-hover:text-gold-ink sm:mt-2 sm:text-xl">{person.name}</h3>
        <p className="mt-1 text-[13px] leading-snug text-muted-foreground sm:text-sm">{person.role}</p>
      </div>
    </Link>
  );
}

export function EmptyBlock({ block }: { block: Extract<Block, { type: "empty" }> }) {
  return (
    <div className="grid gap-6 border border-dashed sm:gap-8 border-[hsl(var(--gold)/0.6)] bg-[hsl(var(--gold)/0.06)] p-5 sm:p-10 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-ink">Being documented</p>
        <p className="mt-2 font-display text-xl leading-tight text-foreground sm:text-[1.9rem]">{block.title}</p>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">{block.body}</p>
        {block.contribute && (
          <Link to={`/contact?topic=contribution&type=${block.contribute}`} className="btn-dark mt-6 inline-flex">
            <Plus size={15} aria-hidden /> Contribute
          </Link>
        )}
      </div>
      {block.needs && (
        <div className="lg:col-span-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-muted-foreground">What we are gathering</p>
          <ul className="mt-3 divide-y divide-foreground/10 border-y border-foreground/10">
            {block.needs.map((n) => (
              <li key={n} className="py-2.5 text-sm text-foreground">{n}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function Articles({ block }: { block: Extract<Block, { type: "articles" }> }) {
  const items = resolveArticles(block);
  if (!items.length) return null;
  const grid = items.slice(0, 6);
  const list = items.slice(6);
  const cat = block.categories?.length === 1 ? block.categories[0] : undefined;
  return (
    <>
      <BlockHeading
        title={block.title ?? "From the Heritage Library"}
        count={items.length}
        action={cat ? { to: `/library?category=${encodeURIComponent(cat)}`, label: "All in the library" } : undefined}
      />
      <div className="grid gap-x-8 gap-y-5 sm:gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {grid.map((p, i) => (
          <Reveal key={p.slug} delay={0.04 * (i % 3)}>
            <ArticleCard post={p} />
          </Reveal>
        ))}
      </div>
      {list.length > 0 && (
        <ul className="mt-6 divide-y sm:mt-12 divide-foreground/10 border-y border-foreground/10">
          {list.map((p) => (
            <li key={p.slug}>
              <Link to={`/library/${p.slug}`} className="group flex items-center justify-between gap-6 py-3.5 sm:py-4">
                <span className="font-display text-base text-foreground group-hover:text-gold-ink sm:text-lg">{p.title}</span>
                <ArrowUpRight size={16} className="shrink-0 text-gold-ink" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function Places({ block }: { block: Extract<Block, { type: "places" }> }) {
  const items = resolvePlaces(block);
  if (!items.length) return null;
  return (
    <>
      <BlockHeading title={block.title ?? "Places recorded"} count={items.length} action={{ to: "/explore/places", label: "All places" }} />
      <ul className="grid gap-3 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((p) => (
          <li key={p.id}>
            <PlaceCard place={p} />
          </li>
        ))}
      </ul>
    </>
  );
}

function People({ block }: { block: Extract<Block, { type: "people" }> }) {
  const items = resolvePeople(block);
  if (!items.length) return null;
  const cat = block.categories?.length === 1 ? block.categories[0] : undefined;
  return (
    <>
      <BlockHeading
        title={block.title ?? "People"}
        count={items.length}
        action={{ to: cat ? `/people/${cat}` : "/people", label: "People directory" }}
      />
      <ul className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
        {items.map((p) => (
          <li key={p.slug}>
            <PersonCard person={p} />
          </li>
        ))}
      </ul>
    </>
  );
}

function Gallery({ block }: { block: Extract<Block, { type: "gallery" }> }) {
  const items = galleryItems(block.groups);
  if (!items.length) return null;
  const group = block.groups?.length === 1 ? block.groups[0] : undefined;
  return (
    <>
      <BlockHeading
        title={block.title ?? "From the archive"}
        count={items.length}
        action={{ to: group ? `/gallery?category=${group}` : "/gallery", label: "Open the gallery" }}
      />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {items.slice(0, 8).map((i) => (
          <li key={i.src} className="group relative aspect-square overflow-hidden bg-surface">
            <Link to={group ? `/gallery?category=${group}` : "/gallery"} aria-label={i.caption ?? i.alt}>
              <Img src={i.src} alt={i.alt} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              {i.caption && (
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 pt-10 text-xs leading-snug text-white">
                  {i.caption}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

function Videos({ block }: { block: Extract<Block, { type: "videos" }> }) {
  const films = ARCHIVE.filter((i) => i.video);
  if (!films.length) return null;
  return (
    <>
      <BlockHeading title={block.title ?? "Films in the archive"} count={films.length} />
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {films.map((f) => (
          <li key={f.video}>
            <figure>
              <video src={f.video} poster={f.src} controls preload="none" playsInline className="aspect-video w-full bg-royal object-cover" />
              <figcaption className="mt-3 text-sm text-foreground">
                {f.caption ?? f.alt}
                {f.town && <span className="text-muted-foreground"> · {TOWNS.find((t) => t.key === f.town)?.name ?? f.town}</span>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </>
  );
}

function Towns({ block }: { block: Extract<Block, { type: "towns" }> }) {
  return (
    <>
      <BlockHeading title={block.title ?? "The seven towns"} action={{ to: "/explore/towns", label: "About the towns" }} />
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
        {TOWNS.map((t) => (
          <li key={t.key}>
            <Link to={t.slug} className="group block">
              <div className="aspect-[3/4] overflow-hidden bg-surface">
                <Img src={t.image} alt="" position={t.imagePosition} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="mt-3 text-[10px] font-semibold tracking-[0.2em] text-gold-ink">{t.numeral}</p>
              <p className="font-display text-lg leading-tight text-foreground group-hover:text-gold-ink">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.oba.title}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

function Kings({ block }: { block: Extract<Block, { type: "kings" }> }) {
  return (
    <>
      <BlockHeading title={block.title ?? "Orimolusi profiles"} />
      <ul className="grid gap-6 sm:grid-cols-2">
        {kings.map((k) => (
          <li key={k.slug}>
            <Link to={`/royal/orimolusi/${k.slug}`} className="group flex gap-5 border border-border bg-card p-4 transition-colors hover:border-[hsl(var(--gold)/0.6)]">
              <div className="h-32 w-24 shrink-0 overflow-hidden bg-surface">
                {k.photo && <Img src={k.photo} alt={k.name} position="50% 15%" className="h-full w-full object-cover" />}
              </div>
              <div className="min-w-0 self-center">
                <p className="font-display text-xl leading-tight text-foreground group-hover:text-gold-ink">{k.name}</p>
                {k.subtitle && <p className="mt-1 text-sm text-muted-foreground">{k.subtitle}</p>}
                <span className="link-gold mt-3 text-xs text-foreground">Royal profile <ArrowRight size={12} aria-hidden /></span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

function LinksBlock({ block }: { block: Extract<Block, { type: "links" }> }) {
  return (
    <>
      <BlockHeading title={block.title ?? "Continue reading"} />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {block.items.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="group flex items-center justify-between gap-4 border border-border bg-card px-5 py-4 transition-colors hover:border-[hsl(var(--gold)/0.6)]">
              <span>
                <span className="block font-display text-lg text-foreground group-hover:text-gold-ink">{l.label}</span>
                {l.note && <span className="text-xs text-muted-foreground">{l.note}</span>}
              </span>
              <ArrowRight size={16} className="shrink-0 text-gold-ink transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

function Projects({ block }: { block: Extract<Block, { type: "projects" }> }) {
  const places = PLACES.filter((p) => /project/i.test(p.id));
  const photos = ARCHIVE.filter((i) => /project/i.test(i.src) && !places.some((p) => p.image === i.src));
  if (!places.length && !photos.length) return null;
  return (
    <>
      <BlockHeading title={block.title ?? "Projects recorded so far"} />
      <ul className="grid gap-3 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {places.map((p) => (
          <li key={p.id}>
            <PlaceCard place={p} />
          </li>
        ))}
        {photos.map((i) => (
          <li key={i.src} className="aspect-[4/3] overflow-hidden bg-surface">
            <Img src={i.src} alt={i.alt} className="h-full w-full object-cover" />
          </li>
        ))}
      </ul>
    </>
  );
}

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "articles":
      return <Articles block={block} />;
    case "places":
      return <Places block={block} />;
    case "people":
      return <People block={block} />;
    case "gallery":
      return <Gallery block={block} />;
    case "videos":
      return <Videos block={block} />;
    case "towns":
      return <Towns block={block} />;
    case "kings":
      return <Kings block={block} />;
    case "links":
      return <LinksBlock block={block} />;
    case "projects":
      return <Projects block={block} />;
    case "empty":
      return <EmptyBlock block={block} />;
    default:
      return null;
  }
}

/** A page's blocks, each in its own band. */
export function BlockList({ blocks }: { blocks: Block[] }) {
  const visible = blocks.filter(blockHasContent);
  return (
    <>
      {visible.map((b, i) => (
        <section key={i} className={cn("py-10 sm:py-20", i % 2 ? "bg-surface" : "bg-background")}>
          <div className="container-main">
            <BlockView block={b} />
          </div>
        </section>
      ))}
    </>
  );
}
