import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Check, Link2, Share2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Seo from "@/components/Seo";
import { keepNames } from "@/lib/keepNames";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { Img, Reveal } from "@/components/site/primitives";
import { BLOG_POSTS } from "@/data/blogPosts";
import NotFound from "@/pages/NotFound";
import seo from "@/config/seo.json";

const readingTime = (content: string[]) => Math.max(1, Math.round(content.join(" ").split(/\s+/).length / 220));

export default function BlogPost() {
  const { slug } = useParams();
  const post = slug ? BLOG_POSTS.find((p) => p.slug === slug) ?? null : null;
  const [copied, setCopied] = useState(false);

  if (!post) return <NotFound />;

  const sameShelf = BLOG_POSTS.filter((p) => p.category === post.category && p.slug !== post.slug);
  const related = (sameShelf.length >= 3 ? sameShelf : [...sameShelf, ...BLOG_POSTS.filter((p) => p.slug !== post.slug && p.category !== post.category)]).slice(0, 3);
  const index = BLOG_POSTS.findIndex((p) => p.slug === post.slug);
  const nextPost = BLOG_POSTS[(index + 1) % BLOG_POSTS.length];
  const url = `${seo.siteUrl}/library/${post.slug}`;

  const share = async () => {
    if (navigator.share) {
      navigator.share({ title: post.title, url: window.location.href }).catch(() => undefined);
    } else {
      await navigator.clipboard?.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.excerpt,
      image: post.image.startsWith("http") ? post.image : `${seo.siteUrl}${post.image}`,
      articleSection: post.category,
      keywords: post.keyword,
      inLanguage: "en",
      url,
      mainEntityOfPage: url,
      publisher: { "@type": "Organization", name: seo.siteName },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: seo.siteUrl },
        { "@type": "ListItem", position: 2, name: "Heritage Library", item: `${seo.siteUrl}/library` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={`${post.title} | Ijebu-Igbo Heritage`}
        description={post.excerpt}
        image={post.image}
        type="article"
        canonicalPath={`/library/${post.slug}`}
        jsonLd={jsonLd}
      />
      <Navbar />

      <main id="main">
        <article>
          {/* Masthead */}
          <header className="bg-background pt-24 sm:pt-32">
            <div className="container-main">
              <nav aria-label="Breadcrumb" className="mb-6 text-[11px] sm:mb-10 uppercase tracking-[0.2em] text-muted-foreground">
                <Link to="/library" className="inline-flex items-center gap-2 hover:text-foreground">
                  <ArrowLeft size={13} aria-hidden /> Heritage Library
                </Link>
                <span className="mx-2 opacity-50">/</span>
                <Link to={`/library?category=${encodeURIComponent(post.category)}`} className="hover:text-foreground">{post.category}</Link>
              </nav>

              <div className="mx-auto max-w-4xl sm:text-center">
                <p className="label-accent !hidden justify-center sm:!inline-flex">{post.category}</p>
                <h1 className="heading-display text-[clamp(2rem,1.1rem+3.6vw,4.6rem)] leading-[1.05] text-foreground sm:leading-[0.95]">{keepNames(post.title)}</h1>
                <p className="mx-auto mt-4 max-w-2xl font-display text-lg sm:mt-7 italic leading-snug text-foreground/70 sm:text-2xl">{post.excerpt}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-3 sm:mt-8 sm:justify-center sm:gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  <span className="hidden sm:inline">Ijebu-Igbo Heritage</span>
                  <span aria-hidden className="hidden sm:inline">·</span>
                  <span>{post.date}</span>
                  <span aria-hidden>·</span>
                  <span>{readingTime(post.content)} min read</span>
                  <button type="button" onClick={share} className="ml-auto inline-flex min-h-[44px] sm:ml-0 sm:min-h-[36px] items-center gap-1.5 hover:text-foreground">
                    {copied ? <Check size={13} aria-hidden /> : <Share2 size={13} aria-hidden />}
                    {copied ? "Link copied" : "Share"}
                  </button>
                </div>
              </div>
            </div>
          </header>

          <figure className="container-main mt-5 sm:mt-16">
            <div data-page-photo className="mx-auto aspect-[16/9] max-w-6xl overflow-hidden bg-surface">
              <Img src={post.image} alt={post.title} position="50% 25%" eager />
            </div>
          </figure>

          {/* Body */}
          <div className="container-main py-8 sm:py-20">
            <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
              <aside className="hidden lg:col-span-3 lg:block">
                <div className="sticky top-28 border-t border-foreground/15 pt-5 text-sm">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">Subject</p>
                  <p className="mt-1.5 font-display text-lg text-foreground">{post.keyword}</p>
                  <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">Shelf</p>
                  <Link to={`/library?category=${encodeURIComponent(post.category)}`} className="mt-1.5 block font-display text-lg text-foreground hover:text-gold-ink">
                    {post.category}
                  </Link>
                </div>
              </aside>

              <div className="lg:col-span-8">
                {post.proverb && (
                  <blockquote className="mb-8 max-w-[68ch] border-l-2 border-accent pl-5 font-display text-[1.45rem] font-semibold leading-snug text-foreground sm:mb-12 sm:pl-7 sm:text-[2rem]">
                    {post.proverb.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </blockquote>
                )}
                <div className="max-w-[68ch] space-y-5 text-[17px] leading-[1.7] sm:space-y-7 sm:text-[18px] sm:leading-[1.8] text-foreground/85">
                  {post.content.map((para, i) => (
                    <p key={i} className={i === 0 ? "drop-cap" : undefined}>{para}</p>
                  ))}
                </div>

                {/* Sources & corrections */}
                <aside className="mt-9 max-w-[68ch] sm:mt-14 border-l-2 border-accent bg-card px-5 py-5 sm:px-6 sm:py-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-ink">Sources &amp; corrections</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-foreground/75">
                    This account draws on the archive's documented records and the oral traditions of Ijebu-Igbo's towns
                    and royal houses. Know a source, a variant telling or a correction?
                  </p>
                  <Link
                    to={`/contact?topic=contribution&type=corrections&record=${encodeURIComponent(post.title)}`}
                    className="link-gold mt-4 text-foreground"
                  >
                    Suggest a correction <ArrowUpRight size={13} aria-hidden />
                  </Link>
                </aside>

                <div className="mt-6 flex items-center gap-3 text-sm text-muted-foreground lg:hidden">
                  <Link2 size={14} aria-hidden /> Filed under{" "}
                  <Link to={`/library?category=${encodeURIComponent(post.category)}`} className="text-foreground underline underline-offset-4">{post.category}</Link>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Related */}
        <section aria-labelledby="related" className="section-padding bg-surface">
          <div className="container-main">
            <Reveal className="mb-6 flex items-end sm:mb-10 justify-between gap-6">
              <div>
                <p className="label-accent">Continue reading</p>
                <h2 id="related" className="heading-section">Related articles</h2>
              </div>
              <Link to={`/library/${nextPost.slug}`} className="link-gold hidden text-foreground sm:inline-flex">
                Next article <ArrowUpRight size={13} aria-hidden />
              </Link>
            </Reveal>
            <div className="grid gap-x-8 gap-y-5 sm:gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <article key={r.slug} className="group flex gap-4 sm:block">
                  <Link to={`/library/${r.slug}`} tabIndex={-1} aria-hidden className="block h-24 w-24 shrink-0 overflow-hidden bg-background sm:h-auto sm:w-auto sm:aspect-[3/2]">
                    <Img src={r.image} alt="" position="50% 30%" className="transition-transform duration-1000 group-hover:scale-[1.04]" />
                  </Link>
                  <div className="min-w-0">
                  <p className="text-[10px] sm:mt-4 font-semibold uppercase tracking-[0.22em] text-gold-ink">{r.category}</p>
                  <h3 className="mt-1.5 font-display text-[1.1rem] sm:mt-2 sm:text-[1.45rem] font-semibold leading-snug text-foreground">
                    <Link to={`/library/${r.slug}`} className="hover:text-gold-ink">{keepNames(r.title)}</Link>
                  </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
