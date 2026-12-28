import type { PostType } from "@/types/types";
import AllLinks from "@/data/AllLinks";
import { langOf } from "@/utils/blogMeta";
import { SITE_NAME, SITE_ROLE, SITE_URL } from "@/utils/site";

// schema.org descriptions of the pages, for search engines. They only repeat
// what a visitor can read on the site.

// The same person everywhere: the site's publisher and every article's author.
const PERSON = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
};

export const homeJsonLd = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      publisher: { "@id": PERSON["@id"] },
    },
    {
      ...PERSON,
      image: `${SITE_URL}/assets/profile2.jpg`,
      jobTitle: SITE_ROLE,
      address: { "@type": "PostalAddress", addressLocality: "Kinshasa", addressCountry: "CD" },
      sameAs: [AllLinks.linkedin, AllLinks.github, AllLinks.twitter, AllLinks.behance, AllLinks.hashnode],
    },
  ] as const,
});

type Article = Pick<PostType, "slug" | "title" | "brief" | "coverImage" | "publishedAt">;

export const articleJsonLd = (post: Article) => {
  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.brief,
    url,
    mainEntityOfPage: url,
    image: post.coverImage ?? `${url}/opengraph-image`,
    datePublished: post.publishedAt,
    inLanguage: langOf(post),
    author: PERSON,
  };
};

// The path to a page, from its section down to the page itself.
export const breadcrumbJsonLd = (steps: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: steps.map(({ name, path }, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
});

// Article titles come from the Hashnode feed: with every "<" escaped, none of
// them can close the script tag the data sits in.
export const toJsonLdHtml = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");
