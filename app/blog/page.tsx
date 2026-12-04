import type { PostType } from "@/types/types";
import { getPosts } from "@/utils/hashnode";
import { langOf, topicOf } from "@/utils/blogMeta";
import { formatShortDate } from "@/utils/format";
import PageHead from "@/components/site/PageHead";
import EndCta from "@/components/site/EndCta";
import { Arrow } from "@/components/site/shapes";
import BlogExplorer from "@/components/blog/BlogExplorer";
import AllLinks from "@/data/AllLinks";
import { SiHashnode } from "react-icons/si";
import s from "@/components/blog/blog.module.css";

const INTRO = "Articles in French and English about developer tools, the Microsoft ecosystem and AI.";

export default async function Blog() {
  let allPosts: PostType[] | null = null;

  try {
    allPosts = await getPosts();
  } catch (err) {
    console.error("Error fetching blog posts:", err);
  }

  const years = allPosts?.map((p) => new Date(p.publishedAt).getUTCFullYear()) ?? [];
  const since = years.length ? Math.min(...years) : null;
  const count = allPosts?.length ?? 0;

  return (
    <>
      <PageHead
        title="Notes on tools, dev and AI"
        text={count ? `${INTRO} ${count === 1 ? "1 article" : `${count} articles`} since ${since}.` : INTRO}
      />

      {allPosts === null && (
        <section className={s.state}>
          <div className="wrap">
            <div className={`empty ${s.stateBox}`} role="alert">
              <h2>The articles could not be loaded</h2>
              <p>The blog feed did not answer. Reload the page, or read the articles directly on Hashnode.</p>
              <a className="btn btn-outline btn-sm" href={AllLinks.hashnode} target="_blank" rel="noopener noreferrer">
                <SiHashnode aria-hidden="true" />
                Open the blog on Hashnode<span className="sr"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {allPosts?.length === 0 && (
        <section className={s.state}>
          <div className="wrap">
            <div className={`empty ${s.stateBox}`}>
              <h2>No articles yet</h2>
              <p>New posts appear here as soon as they are published. Check back soon.</p>
            </div>
          </div>
        </section>
      )}

      {allPosts && allPosts.length > 0 && (
        <BlogExplorer
          posts={allPosts.map((post) => ({
            slug: post.slug,
            title: post.title,
            brief: post.brief,
            coverImage: post.coverImage,
            publishedAt: post.publishedAt,
            date: formatShortDate(post.publishedAt),
            readTime: post.readTimeInMinutes,
            topic: topicOf(post),
            lang: langOf(post),
          }))}
        />
      )}

      <EndCta title="Follow new articles" text="New posts appear first on Hashnode, in French or English.">
        <a className="btn btn-ink" href={AllLinks.hashnode} target="_blank" rel="noopener noreferrer">
          Follow on Hashnode<span className="sr"> (opens in a new tab)</span>
          <Arrow />
        </a>
      </EndCta>
    </>
  );
}
