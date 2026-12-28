import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AllTools from "@/data/AllTools";
import { categoryOf } from "@/data/toolCategories";
import ToolView from "@/components/tools/ToolView";
import ToolCard, { formatToolDate, toolAnchor, toToolItem } from "@/components/tools/ToolCard";
import { TILE_BG, ToolIcon } from "@/components/tools/toolArt";
import ToolTile from "@/components/tools/ToolTile";
import JsonLd from "@/components/site/JsonLd";
import { breadcrumbJsonLd } from "@/utils/structuredData";
import s from "@/components/tools/tools.module.css";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tool: string }>;
}): Promise<Metadata> {
  const slug = (await params).tool;
  const tool = AllTools.find((tool) => tool.slug === `/tools/${slug}`);

  // The page itself answers with a 404; no share card for a missing tool.
  if (!tool) {
    return { title: "Tool not found" };
  }

  return {
    ...tool.seo,
    openGraph: {
      url: "./",
      ...tool.seo,
      images: [{ url: tool.coverImage, width: 1000, height: 500, alt: tool.name }],
    },
  };
}

// These tools render their own <h1>. On their pages the title in the sky
// head keeps its look but is not a heading, so the page has one <h1>.
const HAS_OWN_H1 = new Set([
  "/tools/lofi-space",
  "/tools/qr-code-generator",
  "/tools/sticky-notes",
  "/tools/webRTC-data-transfert",
  "/tools/live-poll",
]);

export default async function DisplayTool({
  params,
}: {
  params: Promise<{ tool: string }>;
}) {
  const slug = (await params).tool;
  const tool = AllTools.find((tool) => tool.slug === `/tools/${slug}`);

  if (!tool) {
    notFound();
  }

  const category = categoryOf(tool.slug);
  const Title = HAS_OWN_H1.has(tool.slug) ? "p" : "h1";

  // Suggest tools from the same family first, then the newest others.
  const others = AllTools.filter((t) => t.slug !== tool.slug).sort(
    (a, b) =>
      Number(categoryOf(b.slug) === category) - Number(categoryOf(a.slug) === category) ||
      b.publishedAt.localeCompare(a.publishedAt)
  );

  return (
    <>
      <section className={`sky-lines ${s.head}`} aria-labelledby="tool-title">
        <div className={`wrap ${s.headIn}`}>
          <nav aria-label="Breadcrumb" className={s.crumbs}>
            {/* Back to this tool's own card, so its tile has a place to land. */}
            <Link href={`/tools#${toolAnchor(tool.slug)}`}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M19 12H5" />
                <path d="M11 18l-6-6 6-6" />
              </svg>
              All tools
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{tool.name}</span>
            <span aria-hidden="true">/</span>
            <span>
              Published <time dateTime={tool.publishedAt}>{formatToolDate(tool.publishedAt)}</time>
            </span>
          </nav>
          <div className={s.intro}>
            <ToolTile slug={tool.slug} className={s.bigTile} background={TILE_BG[category]}>
              <ToolIcon slug={tool.slug} fallback={tool.icon} size={38} />
            </ToolTile>
            <div className={s.introCopy}>
              <Title id="tool-title" className={`h-display ${s.title}`}>
                {tool.name}
              </Title>
              <p className="lead">{tool.description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className={`sec-mist ${s.benchSec}`} aria-label={`${tool.name} tool`}>
        <div className="wrap">
          <div className={s.bench}>
            {/* Whatever a visitor types or creates in a tool stays out of the
                Clarity recordings: text, images and links in here are masked. */}
            <div className={s.stage} data-clarity-mask="true">
              <ToolView slug={tool.slug} />
            </div>
          </div>
        </div>
      </section>

      <section className={s.moreSec} aria-labelledby="more-title">
        <div className="wrap">
          <div className={s.moreHead}>
            <h2 id="more-title" className="h2">
              More tools
            </h2>
            <Link className={`btn btn-outline ${s.allBtn}`} href="/tools">
              All tools
            </Link>
          </div>
          <ul className={`${s.grid} ${s.moreGrid}`}>
            {others.slice(0, 3).map((t) => (
              <li key={t.id}>
                <ToolCard tool={toToolItem(t)} heading="h3" related />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Tools", path: "/tools" },
          { name: tool.name, path: tool.slug },
        ])}
      />
    </>
  );
}
