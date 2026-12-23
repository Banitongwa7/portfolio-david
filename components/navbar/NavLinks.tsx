"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";

type NavItem = { href: string; label: string; current: boolean };

const linkUnder = (target: EventTarget) => (target instanceof Element ? target.closest<HTMLElement>("a") : null);

// The bar's links share one underline. It rests under the current page,
// glides to the link the visitor points at or tabs to, and comes back.
// Until it has been placed (data-mark), and without JavaScript, each link's
// own CSS underline does the job (site.css).
export default function NavLinks({ items }: { items: NavItem[] }) {
  const nav = useRef<HTMLElement>(null);
  const mark = useRef<HTMLSpanElement>(null);
  const current = items.find((item) => item.current)?.href;

  const moveTo = useCallback((link: HTMLElement | null | undefined) => {
    const bar = mark.current;
    if (!bar) return;
    // Pages outside the menu have nothing to underline.
    bar.style.opacity = link ? "1" : "0";
    if (link) bar.style.transform = `translateX(${link.offsetLeft}px) scaleX(${link.offsetWidth})`;
  }, []);

  const rest = useCallback(
    () => moveTo(nav.current?.querySelector<HTMLElement>('[aria-current="page"]')),
    [moveTo]
  );

  useEffect(rest, [rest, current]);

  // Placed without a transition the first time, then again whenever the bar
  // changes size (web fonts, window, the phone layout giving way to this one).
  useEffect(() => {
    const bar = nav.current;
    if (!bar) return;
    const resize = new ResizeObserver(() => {
      rest();
      if (!bar.hasAttribute("data-mark")) {
        void bar.offsetWidth; // applies the first position before transitions start
        bar.setAttribute("data-mark", "");
      }
    });
    resize.observe(bar);
    return () => resize.disconnect();
  }, [rest]);

  return (
    <nav
      ref={nav}
      aria-label="Main"
      className="nav-links"
      onPointerOver={(e) => {
        const link = e.pointerType === "mouse" ? linkUnder(e.target) : null;
        if (link) moveTo(link);
      }}
      onPointerLeave={rest}
      onFocus={(e) => {
        if (e.target.matches(":focus-visible")) moveTo(linkUnder(e.target));
      }}
      onBlur={rest}
    >
      {items.map(({ href, label, current: active }) => (
        <Link key={href} href={href} data-label={label} aria-current={active ? "page" : undefined}>
          {label}
        </Link>
      ))}
      <span ref={mark} className="nav-mark" aria-hidden="true" />
    </nav>
  );
}
