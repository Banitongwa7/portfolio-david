"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LANGS, TOPICS, type Lang, type Topic } from "@/utils/blogMeta";
import { Arrow, HEX_D, SPARK_D } from "@/components/site/shapes";
import { useFlipFilter } from "@/components/motion/useFlipFilter";
import s from "./blog.module.css";

export type BlogListItem = {
  slug: string;
  title: string;
  brief: string;
  coverImage: string | null;
  publishedAt: string;
  date: string;
  readTime: number;
  topic: Topic;
  lang: Lang;
};

type TopicFilter = "all" | Topic;
type LangFilter = "all" | Lang;

const LANG_FILTERS: LangFilter[] = ["all", "fr", "en"];

// Topic, language and reading time, under a title.
function Meta({ post, date = false }: { post: BlogListItem; date?: boolean }) {
  return (
    <span className={s.meta}>
      <span className={`${s.topic} ${s[post.topic]}`}>{TOPICS[post.topic]}</span>
      <span lang={post.lang}>{LANGS[post.lang]}</span>
      {date && <time dateTime={post.publishedAt}>{post.date}</time>}
      <span>{post.readTime} min read</span>
    </span>
  );
}

// Drawn in place of the cover when Hashnode has none.
function FeatArt() {
  return (
    <>
      <svg className={s.artHex} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        <path d={HEX_D} fill="var(--coral)" />
      </svg>
      <svg className={`${s.artHex} ${s.artHexLine}`} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        <path d={HEX_D} fill="none" stroke="var(--ink)" strokeWidth="1" />
      </svg>
      <span className={s.artWin}>
        <span className={s.artBar} />
        <span className={s.artGrid}>
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className={i === 2 ? s.c1 : i === 5 ? s.c2 : i === 11 ? s.c3 : undefined} />
          ))}
        </span>
      </span>
      <svg className={s.artSpark} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d={SPARK_D} fill="var(--azure)" />
      </svg>
      <span className={s.artDot} />
    </>
  );
}

export default function BlogExplorer({ posts }: { posts: BlogListItem[] }) {
  const [topic, setTopic] = useState<TopicFilter>("all");
  const [lang, setLang] = useState<LangFilter>("all");
  // Articles glide to their new place when a filter changes.
  const { scope, capture } = useFlipFilter<HTMLElement>(`${topic}-${lang}`);
  const pickTopic = (next: TopicFilter) => {
    if (next === topic) return;
    capture();
    setTopic(next);
  };
  const pickLang = (next: LangFilter) => {
    if (next === lang) return;
    capture();
    setLang(next);
  };

  const inLang = (p: BlogListItem) => lang === "all" || p.lang === lang;
  const inTopic = (p: BlogListItem) => topic === "all" || p.topic === topic;
  const matches = posts.filter((p) => inLang(p) && inTopic(p));

  // The latest article leads the page whenever the filters include it.
  const [latest] = posts;
  const featured = matches[0] === latest ? latest : null;
  const list = featured ? matches.slice(1) : matches;

  const topics = (["all", ...Object.keys(TOPICS)] as TopicFilter[]).filter(
    (t) => t === "all" || posts.some((p) => p.topic === t)
  );

  const reset = () => {
    capture();
    setTopic("all");
    setLang("all");
  };

  return (
    <>
      <section className={s.filters} aria-label="Filters">
        <div className="wrap">
          <div className={s.bar}>
            <div className={`scroll-row ${s.chips}`} role="group" aria-label="Filter by topic">
              {topics.map((t) => (
                <button key={t} type="button" className="chip" aria-pressed={topic === t} onClick={() => pickTopic(t)}>
                  {t === "all" ? "All topics" : TOPICS[t]}
                  <span className="chip-count">
                    {posts.filter((p) => (t === "all" || p.topic === t) && inLang(p)).length}
                  </span>
                </button>
              ))}
            </div>
            <div className={`seg ${s.langs}`} role="group" aria-label="Filter by language">
              {LANG_FILTERS.map((l) => (
                <button key={l} type="button" aria-pressed={lang === l} onClick={() => pickLang(l)}>
                  {l === "all" ? "All languages" : <span lang={l}>{LANGS[l]}</span>}
                </button>
              ))}
            </div>
          </div>
          <p className={s.count} aria-live="polite">
            {matches.length === 1 ? "1 article" : `${matches.length} articles`}
          </p>
        </div>
      </section>

      <section ref={scope} className={s.posts} aria-labelledby="articles-title">
        <h2 id="articles-title" className="sr">
          Articles
        </h2>

        {featured && (
          <div className="wrap">
            <Link className={s.feat} href={`/blog/${featured.slug}`} data-flip-id={`feat-${featured.slug}`}>
              <span className={`${s.featArt} ${featured.coverImage ? s.photo : ""}`} aria-hidden="true">
                {featured.coverImage ? (
                  <Image
                    src={featured.coverImage}
                    alt=""
                    fill
                    sizes="(min-width: 1248px) 560px, (min-width: 980px) 46vw, 100vw"
                    preload
                  />
                ) : (
                  <FeatArt />
                )}
              </span>
              <div className={s.featBody}>
                <Meta post={featured} date />
                <h3 className={s.featTitle} lang={featured.lang}>
                  {featured.title}
                </h3>
                <p className={s.brief} lang={featured.lang}>
                  {featured.brief}
                </p>
                <span className={s.read} aria-hidden="true">
                  Read the article <Arrow />
                </span>
              </div>
            </Link>
          </div>
        )}

        <div className={`wrap ${s.listWrap}`}>
          {list.length > 0 && (
            <ul className={s.list}>
              {list.map((post) => (
                <li key={post.slug} data-flip-id={post.slug}>
                  <Link className={s.row} href={`/blog/${post.slug}`}>
                    <time className={s.date} dateTime={post.publishedAt}>
                      {post.date}
                    </time>
                    <div className={s.rowBody}>
                      <h3 className={s.rowTitle} lang={post.lang}>
                        {post.title}
                      </h3>
                      <Meta post={post} />
                    </div>
                    <span className={`${s.go} only-wide`} aria-hidden="true">
                      <Arrow size={18} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {matches.length === 0 && (
            <div className={`empty ${s.empty}`}>
              <h3>No article in this language on this topic yet</h3>
              <p>Pick another topic or language, or show every article.</p>
              <button className="btn btn-outline btn-sm" type="button" onClick={reset}>
                Show all articles
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
