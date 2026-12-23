"use client";

import { useEffect, useRef, useState, ViewTransition } from "react";

// A tool's coloured tile, on its cards and at the top of its page. It looks
// the same in both, so it carries the visitor from one to the other: when a
// page change takes away a tile and brings back one with the same name, the
// browser moves it between the two places (site.css, .tool-tile). Browsers
// without view transitions just change page.
//
// Only the chosen tool may travel. The tools list and the tool page always
// carry the shared name; the other places that show tools (the home page and
// "More tools") pass `onlyWhenOpened` and take it when their link is used.
export default function ToolTile({
  slug,
  className,
  background,
  onlyWhenOpened = false,
  children,
}: {
  slug: string;
  className: string;
  background: string;
  onlyWhenOpened?: boolean;
  children: React.ReactNode;
}) {
  const tile = useRef<HTMLSpanElement>(null);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const link = onlyWhenOpened ? tile.current?.closest("a") : null;
    if (!link) return;
    const open = () => setOpened(true);
    link.addEventListener("click", open);
    return () => link.removeEventListener("click", open);
  }, [onlyWhenOpened]);

  return (
    <ViewTransition
      name={onlyWhenOpened && !opened ? undefined : `tool-${slug.split("/").pop()}`}
      share="tool-tile"
      default="none"
    >
      <span ref={tile} className={className} style={{ background }} aria-hidden="true">
        {children}
      </span>
    </ViewTransition>
  );
}
