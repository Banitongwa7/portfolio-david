import Link from "next/link";
import type { PostType } from "@/types/types";
import { TOPICS, langOf, topicOf, type Topic } from "@/utils/blogMeta";
import { formatShortDate } from "@/utils/format";
import { Arrow } from "@/components/site/shapes";
import s from "./home.module.css";

const TOPIC_TONE: Record<Topic, string> = {
  tools: s.tileSky,
  microsoft: s.tilePeach,
  dev: s.tileSun,
  ai: s.tileLilac,
};

export default function Writing({ posts }: { posts: PostType[] }) {
  return (
    <section id="writing" className="sec" aria-labelledby="writing-title">
      <div className="wrap">
        <div className={s.headRow}>
          <h2 id="writing-title" className="h2">
            Notes on tools, dev and AI
          </h2>
          <Link className="btn btn-outline btn-sm" href="/blog">
            All articles
          </Link>
        </div>
        <ul className={s.posts}>
          {posts.map((post) => {
            const topic = topicOf(post);
            return (
              <li key={post.slug}>
                <Link className={s.post} href={`/blog/${post.slug}`}>
                  <span className={s.postTopic}>
                    <span className={`pill ${TOPIC_TONE[topic]}`}>{TOPICS[topic]}</span>
                  </span>
                  <span className={s.postTitle} lang={langOf(post)}>
                    {post.title}
                  </span>
                  <span className={s.postMeta}>
                    <time dateTime={post.publishedAt}>{formatShortDate(post.publishedAt)}</time>, {post.readTimeInMinutes} min
                    read
                  </span>
                  <span className={s.postArrow} aria-hidden="true">
                    <Arrow />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
