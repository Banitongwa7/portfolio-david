"use client";

import { useState } from "react";
import Link from "next/link";
import { Arrow, Hex } from "@/components/site/shapes";
import { TOOL_CATEGORIES, type ToolCategory } from "@/data/toolCategories";
import ToolCard, { toolAnchor, type ToolListItem } from "./ToolCard";
import { TILE_BG } from "./toolArt";
import ToolTile from "./ToolTile";
import { useFlipFilter } from "@/components/motion/useFlipFilter";
import s from "./tools.module.css";

type Filter = "all" | ToolCategory;
const FILTERS: Filter[] = ["all", ...(Object.keys(TOOL_CATEGORIES) as ToolCategory[])];

// A still picture of the Live Poll tool for its featured card.
const POLL = [
  { label: "Next.js", value: 48, color: "var(--coral)" },
  { label: "React Native", value: 31, color: "var(--peach-band)" },
  { label: "Power Apps", value: 21, color: "var(--peach)" },
];

// Tools arrive sorted newest first. The newest one is featured on a dark card
// above the grid while its family (or every family) is shown.
export default function ToolsExplorer({ tools }: { tools: ToolListItem[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  // Cards glide to their new place when the category changes.
  const { scope, capture } = useFlipFilter<HTMLElement>(filter);
  const pick = (next: Filter) => {
    if (next === filter) return;
    capture();
    setFilter(next);
  };
  const list = tools.filter((t) => filter === "all" || t.category === filter);
  const featured = tools[0];
  const showFeatured = featured !== undefined && list.includes(featured);
  const rest = list.filter((t) => t !== featured);

  return (
    <section ref={scope} className={s.panel} aria-label="All tools">
      <div className="wrap">
        <div className={s.toolbar}>
          <div className={`scroll-row ${s.filters}`} role="group" aria-label="Filter by category">
            {FILTERS.map((f) => (
              <button key={f} type="button" className="chip" aria-pressed={filter === f} onClick={() => pick(f)}>
                {f === "all" ? "All" : TOOL_CATEGORIES[f]}
                <span className="chip-count">{tools.filter((t) => f === "all" || t.category === f).length}</span>
              </button>
            ))}
          </div>
          <p className={s.count} aria-live="polite">
            {list.length} tools, newest first
          </p>
        </div>

        {showFeatured && (
          <Link id={toolAnchor(featured.href)} className={s.feat} href={featured.href} data-flip-id="featured">
            <Hex size={260} stroke="var(--night-line)" className={s.featHex} />
            <div className={s.featCopy}>
              <div className={s.featTop}>
                <ToolTile slug={featured.href} className={s.tile} background={TILE_BG[featured.category]}>
                  {featured.icon}
                </ToolTile>
                <span className={s.new}>New</span>
                <span className={s.featMeta}>
                  {TOOL_CATEGORIES[featured.category]}, <time dateTime={featured.iso}>{featured.date}</time>
                </span>
              </div>
              <h2 className={s.featName}>{featured.name}</h2>
              <p className={s.featText}>{featured.description}</p>
              <span className={s.featBtn}>
                Open tool
                <Arrow />
              </span>
            </div>
            {featured.href === "/tools/live-poll" && (
              <div className={s.poll} aria-hidden="true">
                <span className={s.pollLive}>
                  <span className={s.pollDot} />
                  Live results
                </span>
                <span className={s.pollQ}>Which framework for the next sprint?</span>
                <ul className={s.pollList}>
                  {POLL.map((o) => (
                    <li key={o.label}>
                      <span className={s.pollRow}>
                        <span>{o.label}</span>
                        <span>{o.value}%</span>
                      </span>
                      <span className={s.pollBar}>
                        <span style={{ width: `${o.value}%`, background: o.color }} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Link>
        )}

        {rest.length > 0 && (
          <ul className={`${s.grid} ${s.listGrid}`}>
            {rest.map((tool) => (
              <li key={tool.href} id={toolAnchor(tool.href)} data-flip-id={tool.href}>
                <ToolCard tool={tool} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
