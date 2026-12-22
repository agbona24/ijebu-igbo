import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { BLOG_POSTS, type BlogPost } from "@/data/blogPosts";
import { posts, type TopicShelf as Shelf } from "@/data/topics";
import { Img, Reveal } from "@/components/site/primitives";
import { keepNames } from "@/lib/keepNames";
import { cn } from "@/lib/utils";

export const readingTime = (content: string[]) =>
  Math.max(1, Math.round(content.join(" ").split(/\s+/).length / 220));

/**
 * Photographs that stand in for many articles (the archive has no picture of
 * their own yet). Shown on every card they would fill a page with the same
 * image, so small cards drop them and become text-only.
 */
const STOCK_IMAGES = (() => {
  const count = new Map<string, number>();
  for (const p of BLOG_POSTS) count.set(p.image, (count.get(p.image) ?? 0) + 1);
  return new Set([...count].filter(([, n]) => n > 2).map(([src]) => src));
})();

/** Editorial article card used on topic hubs and teasers. */
export function ArticleCard({ post, lead = false, dark = false }: { post: BlogPost; lead?: boolean; dark?: boolean }) {
  const showImage = lead || !STOCK_IMAGES.has(post.image);
  return (
    <Link
      to={`/library/${post.slug}`}
      className={cn("group flex h-full", lead ? "flex-col" : "gap-4 sm:flex-col sm:gap-0", !showImage && (dark ? "border-t border-white/15" : "border-t border-foreground/15"))}
    >
      {showImage && (
        <div className={cn("relative overflow-hidden bg-surface", lead ? "aspect-[16/10]" : "h-24 w-24 shrink-0 sm:h-auto sm:w-auto sm:aspect-[4/3]")}>
          <Img
            src={post.image}
            alt=""
            className="h-full w-full object-cover transition-transform duration-[1.2s] ease-weighted group-hover:scale-[1.04]"
          />
        </div>
      )}
      <div className={cn("flex min-w-0 flex-1 flex-col", !showImage ? "pt-4" : lead ? "pt-4 sm:pt-5" : "sm:pt-5")}>
        <p className={cn("text-[10px] font-semibold uppercase tracking-[0.26em]", dark ? "text-gold-light" : "text-gold-ink")}>
          {post.category} · {readingTime(post.content)} min read
        </p>
        <h3
          className={cn(
            "mt-1.5 font-display font-semibold leading-[1.2] sm:mt-2 sm:leading-[1.15] transition-colors",
            lead ? "text-[1.45rem] sm:text-[2rem]" : "text-[1.1rem] sm:text-[1.3rem]",
            dark ? "text-ivory group-hover:text-gold-light" : "text-foreground group-hover:text-gold-ink",
          )}
        >
          {keepNames(post.title)}
        </h3>
        <p className={cn("mt-1.5 text-sm leading-relaxed sm:mt-3 sm:line-clamp-3", lead ? "line-clamp-3" : "line-clamp-2", dark ? "text-white/60" : "text-muted-foreground")}>
          {post.excerpt}
        </p>
        <span
          className={cn(
            "mt-auto hidden items-center gap-2 pt-4 text-[11px] sm:inline-flex font-semibold uppercase tracking-[0.2em]",
            dark ? "text-gold-light" : "text-foreground",
          )}
        >
          Read <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

/** One themed shelf on a topic hub: header, articles, recorded places and an invitation. */
export function TopicShelfSection({ shelf, index, tone = "light" }: { shelf: Shelf; index: number; tone?: "light" | "surface" }) {
  const items = posts(shelf.slugs);
  const [lead, ...rest] = items;
  return (
    <section
      id={shelf.id}
      aria-labelledby={`${shelf.id}-title`}
      className={cn("section-padding scroll-mt-20", tone === "surface" ? "bg-surface" : "bg-background")}
    >
      <div className="container-main">
        <Reveal className="grid gap-3 sm:gap-6 sm:border-t sm:border-foreground/15 sm:pt-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="label-accent">
              {String(index + 1).padStart(2, "0")} · {shelf.eyebrow}
            </p>
            <h2 id={`${shelf.id}-title`} className="heading-section">
              {keepNames(shelf.title)}
            </h2>
          </div>
          <p className="text-lead self-end lg:col-span-6 lg:col-start-7">{shelf.intro}</p>
        </Reveal>

        {lead && (
          <div className="mt-6 grid gap-x-8 gap-y-6 sm:mt-8 sm:gap-y-10 md:grid-cols-2 lg:grid-cols-12">
            <Reveal className={cn(rest.length ? "md:col-span-2 lg:col-span-6" : "md:col-span-2 lg:col-span-7")}>
              <ArticleCard post={lead} lead />
            </Reveal>
            {rest.length > 0 && (
              <div className="grid gap-x-8 gap-y-5 sm:gap-y-8 sm:grid-cols-2 md:col-span-2 lg:col-span-6">
                {rest.slice(0, 4).map((p, i) => (
                  <Reveal key={p.slug} delay={0.05 * i}>
                    <ArticleCard post={p} />
                  </Reveal>
                ))}
              </div>
            )}
            {!rest.length && shelf.empty && (
              <div className="md:col-span-2 lg:col-span-5">
                <EmptyInvite empty={shelf.empty} />
              </div>
            )}
          </div>
        )}

        {rest.length > 4 && (
          <ul className="mt-10 divide-y divide-foreground/10 border-y border-foreground/10">
            {rest.slice(4).map((p) => (
              <li key={p.slug}>
                <Link to={`/library/${p.slug}`} className="group flex items-center justify-between gap-6 py-4">
                  <span className="font-display text-lg text-foreground group-hover:text-gold-ink">{p.title}</span>
                  <ArrowUpRight size={16} className="shrink-0 text-gold-ink" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        )}

        {shelf.places && (
          <div className="mt-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-muted-foreground">Recorded in the archive</p>
            <ul className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
              {shelf.places.map((pl) => (
                <li key={pl.name}>
                  <Link to={pl.href} className="group block">
                    <div className="aspect-[4/3] overflow-hidden bg-surface">
                      <Img src={pl.image} alt={pl.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <p className="mt-3 font-display text-lg leading-tight text-foreground group-hover:text-gold-ink">{pl.name}</p>
                    <p className="text-xs text-muted-foreground">{pl.note}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {shelf.empty && rest.length > 0 && (
          <div className="mt-10">
            <EmptyInvite empty={shelf.empty} wide />
          </div>
        )}
        {shelf.empty && !lead && <EmptyInvite empty={shelf.empty} wide />}
      </div>
    </section>
  );
}

export function EmptyInvite({ empty, wide = false }: { empty: NonNullable<Shelf["empty"]>; wide?: boolean }) {
  return (
    <div
      className={cn(
        "flex h-full flex-col justify-between gap-6 border border-dashed border-[hsl(var(--gold)/0.6)] bg-[hsl(var(--gold)/0.06)] p-5 sm:p-9",
        wide && "md:flex-row md:items-center",
      )}
    >
      <div className="max-w-xl">
        <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-ink">Being documented</p>
        <p className="mt-2 font-display text-xl leading-tight text-foreground sm:text-2xl">{empty.title}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{empty.body}</p>
      </div>
      <Link to={`/contact?topic=contribution&type=${empty.type}`} className="btn-dark shrink-0 self-start md:self-auto">
        <Plus size={15} aria-hidden /> Contribute
      </Link>
    </div>
  );
}
