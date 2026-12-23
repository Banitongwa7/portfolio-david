"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Lang } from "@/utils/blogMeta";
import s from "./article.module.css";

export type TocItem = { id: string; text: string };

// "On this page": the article's h2s, with the section being read marked.
// A heading becomes current once it scrolls past the top third of the window;
// during the introduction none is. At the very bottom of the page the last one
// is current, however short its section. A coral marker glides from one entry
// to the next.
export default function Toc({ items, lang }: { items: TocItem[]; lang: Lang }) {
  const [active, setActive] = useState<string>();
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((h): h is HTMLElement => h !== null);
    if (!headings.length) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const atBottom = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
      if (atBottom) {
        setActive(headings[headings.length - 1].id);
        return;
      }
      const line = window.innerHeight / 3;
      let current: string | undefined;
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top > line) break;
        current = heading.id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  // Moves the marker onto the current entry. Its position and height are
  // custom properties, so the move is a CSS transition (article.module.css).
  // The row is measured, not the link: rows are positioned, so a link's own
  // offsetTop is always 0.
  const placeMarker = useCallback(() => {
    const ol = list.current;
    const row = ol?.querySelector('a[aria-current="location"]')?.closest("li");
    if (!ol || !row) return;
    ol.style.setProperty("--mark-y", `${row.offsetTop}px`);
    ol.style.setProperty("--mark-h", `${row.offsetHeight}px`);
  }, []);

  useLayoutEffect(placeMarker, [placeMarker, active]);

  // On short windows a long list scrolls inside its own box: bring the current
  // entry into view there. Only the box moves, never the page.
  useEffect(() => {
    const row = list.current?.querySelector('a[aria-current="location"]')?.closest("li");
    const box = row?.closest("aside");
    if (!row || !box) return;
    const margin = 24;
    const entry = row.getBoundingClientRect();
    const view = box.getBoundingClientRect();
    if (entry.top < view.top + margin) box.scrollBy({ top: entry.top - view.top - margin });
    else if (entry.bottom > view.bottom - margin) box.scrollBy({ top: entry.bottom - view.bottom + margin });
  }, [active]);

  // Entries wrap differently when the window or the font changes.
  useEffect(() => {
    if (!list.current) return;
    const resize = new ResizeObserver(placeMarker);
    resize.observe(list.current);
    return () => resize.disconnect();
  }, [placeMarker]);

  return (
    <nav className={s.toc} aria-label="On this page">
      <p className={s.tocTitle}>On this page</p>
      <ol ref={list}>
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} lang={lang} aria-current={active === item.id ? "location" : undefined}>
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
