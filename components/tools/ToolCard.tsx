import Link from "next/link";
import { Arrow } from "@/components/site/shapes";
import { TOOL_CATEGORIES, categoryOf, type ToolCategory } from "@/data/toolCategories";
import type { ToolType } from "@/types/types";
import { TILE_BG, ToolIcon } from "./toolArt";
import ToolTile from "./ToolTile";
import s from "./tools.module.css";

export type ToolListItem = {
  name: string;
  description: string;
  href: string;
  // ISO day for <time>, and the same day written out for people.
  iso: string;
  date: string;
  category: ToolCategory;
  icon: React.ReactNode;
};

export const formatToolDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

// Where a tool sits in the list: its page links back to /tools#this.
export const toolAnchor = (slug: string) => slug.split("/").pop();

// What a card needs from a tool in data/AllTools.
export const toToolItem = (tool: ToolType): ToolListItem => ({
  name: tool.name,
  description: tool.description,
  href: tool.slug,
  iso: tool.publishedAt,
  date: formatToolDate(tool.publishedAt),
  category: categoryOf(tool.slug),
  icon: <ToolIcon slug={tool.slug} fallback={tool.icon} />,
});

// One tool in a grid: the tools list and the "More tools" row of a tool page.
export default function ToolCard({
  tool,
  heading: Heading = "h2",
  related = false,
}: {
  tool: ToolListItem;
  heading?: "h2" | "h3";
  // Shown next to another tool, on that tool's page.
  related?: boolean;
}) {
  return (
    <Link className={s.card} href={tool.href}>
      <ToolTile slug={tool.href} className={s.tile} background={TILE_BG[tool.category]} onlyWhenOpened={related}>
        {tool.icon}
      </ToolTile>
      <Heading className={s.name}>{tool.name}</Heading>
      <p className={s.text}>{tool.description}</p>
      <span className={s.meta}>
        <span>
          {TOOL_CATEGORIES[tool.category]}, <time dateTime={tool.iso}>{tool.date}</time>
        </span>
        <span className={s.open}>
          Open tool
          <Arrow />
        </span>
      </span>
    </Link>
  );
}
