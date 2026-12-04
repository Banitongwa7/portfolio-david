"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/utils/blogMeta";
import s from "./article.module.css";

export type TocItem = { id: string; text: string };

// "On this page": the article's h2s, with the section being read marked.
// A heading becomes current once it scrolls past the top third of the window.
export default function Toc({ items, lang }: { items: TocItem[]; lang: Lang }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((h): h is HTMLElement => h !== null);
    if (!headings.length) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight / 3;
      let current = headings[0].id;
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

  return (
    <nav className={s.toc} aria-label="On this page">
      <p className={s.tocTitle}>On this page</p>
      <ol>
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} lang={lang} aria-current={active === item.id ? "true" : undefined}>
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
