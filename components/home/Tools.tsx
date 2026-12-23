import Link from "next/link";
import AllTools from "@/data/AllTools";
import { TOOL_CATEGORIES, categoryOf } from "@/data/toolCategories";
import { Arrow } from "@/components/site/shapes";
import { TILE_BG, ToolIcon } from "@/components/tools/toolArt";
import ToolTile from "@/components/tools/ToolTile";
import s from "./home.module.css";

const FEATURED = ["/tools/color-generator", "/tools/lofi-space", "/tools/qr-code-generator", "/tools/sticky-notes"];

export default function Tools() {
  const featured = FEATURED.map((slug) => AllTools.find((t) => t.slug === slug)).filter(
    (t): t is (typeof AllTools)[number] => Boolean(t)
  );
  const tools = featured.length === FEATURED.length ? featured : AllTools.slice(0, 4);

  return (
    <section id="tools" className={`sec sec-mist ${s.center}`} aria-labelledby="tools-title">
      <div className="wrap">
        <h2 id="tools-title" className="h2" data-reveal="title">
          {AllTools.length} free tools, built to try ideas
        </h2>
        <p className={s.toolsText}>Small browser tools you can use right now, from a lofi player to live polls.</p>
        <ul className={s.toolGrid}>
          {tools.map((tool) => (
            <li key={tool.slug} data-reveal="card">
              <Link className={s.toolCard} href={tool.slug}>
                {/* Same tile and icon as on the tools page. */}
                <ToolTile
                  slug={tool.slug}
                  className={s.toolTile}
                  background={TILE_BG[categoryOf(tool.slug)]}
                  onlyWhenOpened
                >
                  <ToolIcon slug={tool.slug} fallback={tool.icon} size={34} />
                </ToolTile>
                <span className={s.toolName}>{tool.name}</span>
                <span className={s.toolCat}>{TOOL_CATEGORIES[categoryOf(tool.slug)]}</span>
                <span className={s.toolOpen}>
                  Open tool
                  <Arrow size={14} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link className="btn btn-outline btn-sm" href="/tools">
          Explore all tools
        </Link>
      </div>
    </section>
  );
}
