"use client";

import { useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import AllProjects, { PRACTICES, PRACTICE_SLUG, type Practice, type Project } from "@/data/AllProjects";
import { Arrow } from "@/components/site/shapes";
import { useFlipFilter } from "@/components/motion/useFlipFilter";
import s from "./projects.module.css";

type Filter = "all" | Practice;
const FILTERS: Filter[] = ["all", "pp", "web", "ai"];
const MAX_CHIPS = 4;

// The dot on each card's practice label.
const PRACTICE_DOT: Record<Practice, string> = {
  pp: "var(--coral)",
  web: "var(--azure)",
  ai: "var(--indigo)",
};

// The icon says where the button leads before the label is read.
type Kind = NonNullable<Project["linkKind"]> | "Private";
const KIND_PATHS: Record<Kind, React.ReactNode> = {
  "Product page": (
    <>
      <path d="M21 8l-9-5-9 5 9 5 9-5z" />
      <path d="M3 8v8l9 5 9-5V8" />
      <path d="M12 13v8" />
    </>
  ),
  "Live site": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18z" />
    </>
  ),
  "Open source": (
    <>
      <path d="M8 8l-4 4 4 4" />
      <path d="M16 8l4 4-4 4" />
    </>
  ),
  Private: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
};

function KindIcon({ kind }: { kind: Kind }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {KIND_PATHS[kind]}
    </svg>
  );
}

// How the screenshot sits in its 220px frame: cut to fill, or shown whole
// with a wide margin (logos) or a normal one.
const mediaClass = (p: Project) =>
  [
    s.media,
    p.imageFit === "cover" ? s.cover : p.imagePad ? s.padWide : "",
    /^#f{3}(f{3})?$/i.test(p.imageBg) ? s.onWhite : "",
  ]
    .filter(Boolean)
    .join(" ");

const practiceFromSlug = (slug: string | null): Filter =>
  (Object.keys(PRACTICE_SLUG) as Practice[]).find((p) => PRACTICE_SLUG[p] === slug) ?? "all";

export default function ProjectsExplorer() {
  const params = useSearchParams();
  const [practice, setPractice] = useState<Filter>(() => practiceFromSlug(params.get("practice")));
  const [query, setQuery] = useState("");
  // Cards glide to their new place when the practice changes.
  const { scope, capture } = useFlipFilter<HTMLElement>(practice);

  const needle = query.trim().toLowerCase();
  const matches = (p: Project) =>
    !needle || p.name.toLowerCase().includes(needle) || p.stack.some((t) => t.toLowerCase().includes(needle));
  const list = AllProjects.filter((p) => (practice === "all" || p.practice === practice) && matches(p));
  const count = (f: Filter) => AllProjects.filter((p) => (f === "all" || p.practice === f) && matches(p)).length;

  const pick = (next: Filter) => {
    if (next === practice) return;
    capture();
    setPractice(next);
  };

  const reset = () => {
    capture();
    setQuery("");
    setPractice("all");
  };

  return (
    <section ref={scope} className={s.panel} aria-labelledby="results-title">
      <div className="wrap">
        <h2 id="results-title" className="sr">
          All projects
        </h2>
        <div className={s.toolbar}>
          <div className={`scroll-row ${s.filters}`} role="group" aria-label="Filter by practice">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className="chip"
                aria-pressed={practice === f}
                onClick={() => pick(f)}
              >
                {f === "all" ? "All" : PRACTICES[f]}
                <span className="chip-count">{count(f)}</span>
              </button>
            ))}
          </div>
          <label className={s.search}>
            <span className="sr">Search projects</span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
              focusable="false"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </svg>
            <input
              type="search"
              placeholder="Search by name or technology"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </div>
        <p className={s.count} aria-live="polite">
          Showing {list.length} of {AllProjects.length} projects
        </p>

        {list.length > 0 ? (
          <ul className={s.grid}>
            {list.map((p) => {
              const isPrivate = !p.link || p.link === "#";
              const kind = p.linkKind ?? "Product page";
              return (
                <li key={p.id} data-flip-id={p.id}>
                  <article className={s.card}>
                    <div className={mediaClass(p)} style={{ background: p.imageBg }}>
                      <div className={s.frame}>
                        <Image
                          src={p.image}
                          alt={`${p.name} screens`}
                          fill
                          sizes="(min-width: 1056px) 384px, (min-width: 712px) 50vw, 100vw"
                          className={s.img}
                        />
                      </div>
                      <span className={s.badge}>
                        <span className={s.dot} style={{ background: PRACTICE_DOT[p.practice] }} aria-hidden="true" />
                        {PRACTICES[p.practice]}
                      </span>
                    </div>
                    <div className={s.body}>
                      <h3 className={s.name}>{p.name}</h3>
                      <p className={s.desc}>{p.description}</p>
                      <ul className={s.stack} aria-label="Technologies">
                        {p.stack.slice(0, MAX_CHIPS).map((t) => (
                          <li key={t} className="tech">
                            {t}
                          </li>
                        ))}
                        {p.stack.length > MAX_CHIPS && (
                          <li className={`tech ${s.more}`}>
                            <span aria-hidden="true">+{p.stack.length - MAX_CHIPS}</span>
                            <span className="sr">{p.stack.slice(MAX_CHIPS).join(", ")}</span>
                          </li>
                        )}
                      </ul>
                      <div className={s.foot}>
                        {isPrivate ? (
                          <span className={`${s.kind} ${s.private}`}>
                            <KindIcon kind="Private" />
                            Private client project
                          </span>
                        ) : (
                          <>
                            <span className={s.kind}>
                              <KindIcon kind={kind} />
                              {kind}
                            </span>
                            <a
                              className={`btn btn-ink ${s.cta}`}
                              href={p.link}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {p.linkLabel ?? "Open"}
                              <span className="sr"> {p.name} (opens in a new tab)</span>
                              <Arrow />
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="empty">
            <h3>{needle ? <>No project matches “{query.trim()}”</> : "No project in this practice yet"}</h3>
            <p>Try another technology, or show every project again.</p>
            <button className={`btn btn-outline ${s.reset}`} type="button" onClick={reset}>
              Show all projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
