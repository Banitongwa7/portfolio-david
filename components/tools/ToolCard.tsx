import Link from "next/link";
import { Arrow } from "@/components/site/shapes";
import { TOOL_CATEGORIES, categoryOf, type ToolCategory } from "@/data/toolCategories";
import type { ToolType } from "@/types/types";
import { TILE_BG, ToolIcon } from "./toolArt";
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
export default function ToolCard({ tool, heading: Heading = "h2" }: { tool: ToolListItem; heading?: "h2" | "h3" }) {
  return (
    <Link className={s.card} href={tool.href}>
      <span className={s.tile} style={{ background: TILE_BG[tool.category] }} aria-hidden="true">
        {tool.icon}
      </span>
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
