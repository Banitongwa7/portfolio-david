"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { HiXMark } from "react-icons/hi2";
import AllLinks from "@/data/AllLinks";
import { SOCIALS } from "@/components/site/socials";
import { Arrow } from "@/components/site/shapes";

export const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/tools", label: "Tools" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

// The Tawk chat bubble sits above everything; it is hidden while the menu is open.
type TawkApi = { hideWidget?: () => void; showWidget?: () => void };
const tawk = () => (window as unknown as { Tawk_API?: TawkApi }).Tawk_API;

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="logo" aria-label="David Banitongwa, home" onClick={onClick}>
      <span className="logo-mark" aria-hidden="true">
        D
      </span>
      <span className="logo-word" aria-hidden="true">
        David<span>.</span>
      </span>
    </Link>
  );
}

// Every page opens on a sky background, so the bar shares it.
export default function NavBar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const dialog = document.getElementById("mobile-menu");
    dialog?.querySelector<HTMLElement>(".mmenu-close")?.focus();
    document.body.style.overflow = "hidden";
    tawk()?.hideWidget?.();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
        return;
      }
      // Keep Tab inside the open menu.
      if (e.key === "Tab" && dialog) {
        const items = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE));
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      tawk()?.showWidget?.();
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    menuButton.current?.focus();
  };

  return (
    <header className="nav sky-lines">
      <div className="wrap nav-in">
        <Logo />

        <nav aria-label="Main" className="nav-links">
          {NAV_ITEMS.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={isActive(pathname, href) ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>

        <div className="nav-end">
          <a className="btn btn-outline btn-sm nav-cta" href={AllLinks.needService} target="_blank" rel="noopener noreferrer">
            Start a project<span className="sr"> (opens in a new tab)</span>
            <Arrow />
          </a>
          <button
            ref={menuButton}
            type="button"
            className="menu-btn"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 8h16" />
              <path d="M4 16h16" />
            </svg>
          </button>
        </div>
      </div>

      {menuOpen &&
        createPortal(
          <div className="mmenu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
            <div className="mmenu-top">
              <Logo onClick={() => setMenuOpen(false)} />
              <button type="button" className="mmenu-close" aria-label="Close menu" onClick={closeMenu}>
                <HiXMark size={22} aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile">
              <ul className="mmenu-list">
                {NAV_ITEMS.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} aria-current={isActive(pathname, href) ? "page" : undefined} onClick={() => setMenuOpen(false)}>
                      {label}
                      <Arrow size={22} />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mmenu-foot">
              <a className="btn btn-ink" href={AllLinks.needService} target="_blank" rel="noopener noreferrer">
                Start a project<span className="sr"> (opens in a new tab)</span>
                <Arrow />
              </a>
              <Link className="btn btn-outline" href="/contact" onClick={() => setMenuOpen(false)}>
                Send a message
              </Link>
              <ul className="mmenu-social">
                {SOCIALS.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`}>
                      <Icon aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>,
          document.body
        )}
    </header>
  );
}
