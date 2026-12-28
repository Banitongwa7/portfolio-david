import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProgressBar from "./progressbar";
import type { Metadata } from "next";
import { getPost, getPosts } from "@/utils/hashnode";
import { LANGS, TOPICS, langOf, topicOf, type Lang, type Topic } from "@/utils/blogMeta";
import { formatLongDate } from "@/utils/format";
import { cleanArticleHtml } from "@/utils/articleHtml";
import { SITE_URL } from "@/utils/site";
import { HEX_D, SPARK_D } from "@/components/site/shapes";
import ShareBar from "@/components/blog/ShareBar";
import Toc, { type TocItem } from "@/components/blog/Toc";
import JsonLd from "@/components/site/JsonLd";
import { articleJsonLd, breadcrumbJsonLd } from "@/utils/structuredData";
import s from "@/components/blog/article.module.css";

// Articles are rendered at build time and refreshed hourly, like the feed.
// A post published since the last build is rendered on its first visit.
export const revalidate = 3600;

export async function generateStaticParams() {
  try {
    return (await getPosts()).map((post) => ({ blogSlug: post.slug }));
  } catch (err) {
    // The build must not fail because the feed is down; pages render on demand.
    console.error("Could not list blog posts at build time:", err);
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ blogSlug: string }>;
}): Promise<Metadata> {
  // A feed outage is handled by the page itself (app/error.tsx); the
  // metadata just falls back to the site defaults.
  const article = await getPost((await params).blogSlug).catch(() => null);

  if (!article) {
    return {};
  }

  return {
    title: article.title,
    description: article.brief,
    openGraph: {
      type: "article",
      url: "./",
      title: article.title,
      description: article.brief,
      publishedTime: article.publishedAt,
      // The share image comes from the sibling opengraph-image.tsx.
    },
    twitter: {
      card: "summary_large_image",
    },
  };
}

const AUTHOR_PHOTO = "/assets/profile2.jpg";

const slugify = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

// Heading text for the contents list. Entities are decoded (a heading about
// <Suspense> arrives as &lt;Suspense&gt;); &amp; goes last so "&amp;lt;"
// stays the literal text "&lt;".
const plainText = (html: string) =>
  html
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code: string) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&amp;/g, "&")
    .trim();

// Gives every h2 an id (keeping one the feed already set) and returns the
// table of contents built from them.
function withAnchors(html: string) {
  const toc: TocItem[] = [];
  const used = new Set<string>();
  const out = html.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/gi, (match, attrs: string, inner: string) => {
    const text = plainText(inner);
    const existing = attrs.match(/\sid="([^"]+)"/);
    let id = existing?.[1] ?? (slugify(text) || "section");
    if (!existing) {
      // Repeated headings get -2, -3... after the first.
      const base = id;
      for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    }
    used.add(id);
    toc.push({ id, text });
    return existing ? match : `<h2${attrs} id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}

function ArrowLeft() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M19 12H5" />
      <path d="M11 18l-6-6 6-6" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

// Drawn in place of the cover when Hashnode has none: the topic and the
// language, each in a hexagon.
function CoverArt({ topic, lang }: { topic: Topic; lang: Lang }) {
  return (
    <>
      <svg className={`${s.artHex} ${s.artLeft}`} viewBox="0 0 100 100" focusable="false">
        <path d={HEX_D} fill="var(--ink)" />
      </svg>
      <svg className={`${s.artHex} ${s.artRight}`} viewBox="0 0 100 100" focusable="false">
        <path d={HEX_D} fill="var(--coral)" />
      </svg>
      <span className={`${s.artWord} ${s.artLeft}`}>{TOPICS[topic]}</span>
      <span className={`${s.artWord} ${s.artRight}`}>{lang}</span>
      <svg className={s.artSpark1} viewBox="0 0 24 24" focusable="false">
        <path d={SPARK_D} fill="var(--azure)" />
      </svg>
      <svg className={s.artSpark2} viewBox="0 0 24 24" focusable="false">
        <path d={SPARK_D} fill="var(--pink)" />
      </svg>
      <span className={s.artDot} />
    </>
  );
}

export default async function PostArticle({
  params,
}: {
  params: Promise<{ blogSlug: string }>;
}) {
  const slug = (await params).blogSlug;
  const posts = await getPosts();
  const index = posts.findIndex((p) => p.slug === slug);
  const article = posts[index];

  if (!article) {
    notFound();
  }

  const { html, toc } = withAnchors(cleanArticleHtml(article.html));
  const lang = langOf(article);
  const newer = posts[index - 1];
  const older = posts[index + 1];

  return (
    <>
      <ProgressBar targetId="article-body" />
      <article>
        <header className={`sky-lines ${s.head}`}>
          <div className={s.headIn}>
            <Link href="/blog" className={s.back}>
              <ArrowLeft />
              Back to blog
            </Link>
            {article.tags.length > 0 && (
              <ul className={s.tags} aria-label="Tags">
                {article.tags.map((tag) => (
                  <li key={tag} className="pill pill-white">
                    {tag}
                  </li>
                ))}
              </ul>
            )}
            <h1 className={`h-display ${s.title}`} lang={lang}>
              {article.title}
            </h1>
            <p className={s.meta}>
              <span className={s.by}>
                <Image src={AUTHOR_PHOTO} alt="" width={36} height={36} className={s.avatar} />
                By {article.author || "David B."}
              </span>
              <span>
                Published <time dateTime={article.publishedAt}>{formatLongDate(article.publishedAt)}</time>
              </span>
              <span>{article.readTimeInMinutes} min read</span>
              <span>
                In <span lang={lang}>{LANGS[lang]}</span>
              </span>
            </p>
          </div>
        </header>

        <div className={s.coverWrap}>
          <div className={s.cover} aria-hidden="true">
            {article.coverImage ? (
              <Image
                src={article.coverImage}
                alt=""
                fill
                sizes="(min-width: 1088px) 1040px, calc(100vw - 48px)"
                preload
              />
            ) : (
              <CoverArt topic={topicOf(article)} lang={lang} />
            )}
          </div>
        </div>

        <div className={s.main}>
          <div className={`${s.cols} ${toc.length ? "" : s.solo}`}>
            {toc.length > 0 && (
              <aside className={s.aside}>
                <Toc items={toc} lang={lang} />
              </aside>
            )}
            <div className={s.col}>
              <div id="article-body" lang={lang} className={s.body} dangerouslySetInnerHTML={{ __html: html }} />

              <footer>
                <ShareBar url={`${SITE_URL}/blog/${article.slug}`} title={article.title} />
                <div className={s.author}>
                  <Image src={AUTHOR_PHOTO} alt="" width={72} height={72} className={s.authorPhoto} />
                  <div className={s.authorText}>
                    <p className={s.authorName}>Written by David Banitongwa</p>
                    <p className={s.authorBio}>
                      Software engineer and Microsoft Power Platform developer. Writes about tools, dev and AI.
                    </p>
                  </div>
                  <Link className={s.about} href="/about">
                    About me
                  </Link>
                </div>
              </footer>
            </div>
          </div>
        </div>

        {(older || newer) && (
          <div className={s.more}>
            <nav className={s.pn} aria-label="More articles">
              {older && (
                <Link href={`/blog/${older.slug}`}>
                  <span className={s.pnLabel}>
                    <ArrowLeft />
                    Previous article
                  </span>
                  <span className={s.pnTitle} lang={langOf(older)}>
                    {older.title}
                  </span>
                </Link>
              )}
              {newer && (
                <Link className={s.next} href={`/blog/${newer.slug}`}>
                  <span className={s.pnLabel}>
                    Next article
                    <ArrowRight />
                  </span>
                  <span className={s.pnTitle} lang={langOf(newer)}>
                    {newer.title}
                  </span>
                </Link>
              )}
            </nav>
          </div>
        )}
      </article>
      <JsonLd data={articleJsonLd(article)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Blog", path: "/blog" },
          { name: article.title, path: `/blog/${article.slug}` },
        ])}
      />
    </>
  );
}
