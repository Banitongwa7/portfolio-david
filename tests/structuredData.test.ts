import { describe, expect, it } from "vitest";
import { articleJsonLd, breadcrumbJsonLd, homeJsonLd, toJsonLdHtml } from "@/utils/structuredData";

const post = {
  slug: "git-ou-jujutsu",
  title: "Git ou Jujutsu, quel outil choisir ?",
  brief: "Comparez Git et Jujutsu",
  coverImage: "https://cdn.hashnode.com/cover.png",
  publishedAt: "2025-10-04T08:00:00.000Z",
};

describe("homeJsonLd", () => {
  const [site, person] = homeJsonLd()["@graph"];

  it("names the site and its address", () => {
    expect(site).toMatchObject({
      "@type": "WebSite",
      name: "David Banitongwa",
      url: "https://www.davidbanitongwa.com/",
    });
  });

  it("describes David as the site's publisher", () => {
    expect(person).toMatchObject({ "@type": "Person", name: "David Banitongwa" });
    expect(site.publisher).toEqual({ "@id": person["@id"] });
  });

  it("links to the public profiles, not to the project form", () => {
    expect(person.sameAs).toContain("https://github.com/Banitongwa7");
    expect(person.sameAs).toHaveLength(5);
    expect(person.sameAs.join()).not.toContain("forms.gle");
  });
});

describe("articleJsonLd", () => {
  it("describes the article with its own address, date and language", () => {
    expect(articleJsonLd(post)).toMatchObject({
      "@type": "BlogPosting",
      headline: "Git ou Jujutsu, quel outil choisir ?",
      description: "Comparez Git et Jujutsu",
      url: "https://www.davidbanitongwa.com/blog/git-ou-jujutsu",
      datePublished: "2025-10-04T08:00:00.000Z",
      inLanguage: "fr",
      image: "https://cdn.hashnode.com/cover.png",
    });
  });

  it("credits the same person as the home page", () => {
    const { author } = articleJsonLd(post);
    expect(author).toMatchObject({ "@type": "Person", name: "David Banitongwa" });
    expect(author["@id"]).toBe(homeJsonLd()["@graph"][1]["@id"]);
  });

  it("falls back to the share image when Hashnode has no cover", () => {
    expect(articleJsonLd({ ...post, coverImage: null }).image).toBe(
      "https://www.davidbanitongwa.com/blog/git-ou-jujutsu/opengraph-image"
    );
  });
});

describe("breadcrumbJsonLd", () => {
  it("numbers the steps from 1 and gives each its full address", () => {
    expect(
      breadcrumbJsonLd([
        { name: "Tools", path: "/tools" },
        { name: "Text Analyzer", path: "/tools/text-analyzer" },
      ]).itemListElement
    ).toEqual([
      { "@type": "ListItem", position: 1, name: "Tools", item: "https://www.davidbanitongwa.com/tools" },
      { "@type": "ListItem", position: 2, name: "Text Analyzer", item: "https://www.davidbanitongwa.com/tools/text-analyzer" },
    ]);
  });
});

describe("toJsonLdHtml", () => {
  it("keeps text from the feed from closing the script tag", () => {
    const data = { headline: "</script><script>alert(1)</script>" };
    const html = toJsonLdHtml(data);
    expect(html).not.toContain("<");
    expect(JSON.parse(html)).toEqual(data);
  });
});
