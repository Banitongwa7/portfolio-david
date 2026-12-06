"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { HiXMark } from "react-icons/hi2";
import AllLinks from "@/data/AllLinks";
import { SOCIALS } from "@/components/site/socials";
import { Arrow } from "@/components/site/shapes";
import { gsap, MOTION, MOTION_OK, useGSAP } from "@/components/motion/gsap";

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

// Scroll distances, in pixels, for the bar's states.
const SCROLLED_AT = 24; // turns white and frosted
const HIDE_AFTER = 240; // may slide away while reading down
const MIN_DELTA = 8; // ignores tiny scroll jitter

// The Tawk chat bubble sits above everything; it is hidden while the menu is open.
type TawkApi = { hideWidget?: () => void; showWidget?: () => void };
const tawk = () => (window as unknown as { Tawk_API?: TawkApi }).Tawk_API;

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="logo" aria-label="David Banitongwa, home" onClick={onClick}>
      <span className="logo-word" aria-hidden="true">
        David<span>.</span>
      </span>
    </Link>
  );
}

// Every page opens on a sky background, so the bar shares it. The bar sticks
// to the top of the window: it slides away while the visitor reads down and
// comes back as soon as they scroll up. Its state is mirrored on <html
// data-nav> so sticky elements lower in the page (the article contents) can
// sit below it.
export default function NavBar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const closing = useRef(false);

  // Sticky bar states, from a passive scroll listener (one update per frame).
  useEffect(() => {
    const bar = header.current;
    if (!bar) return;
    const root = document.documentElement;
    let lastY = window.scrollY;
    let hidden = false;
    let frame = 0;

    const setHidden = (next: boolean) => {
      if (next === hidden) return;
      hidden = next;
      bar.toggleAttribute("data-hidden", next);
      root.dataset.nav = next ? "hidden" : "shown";
    };

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      bar.toggleAttribute("data-scrolled", y > SCROLLED_AT);
      if (y <= HIDE_AFTER) {
        setHidden(false);
        lastY = y;
        return;
      }
      if (Math.abs(y - lastY) < MIN_DELTA) return;
      setHidden(y > lastY);
      lastY = y;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    root.dataset.nav = "shown";
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  // The menu opens with the panel settling in and its links following one by
  // one. Opacity only, never visibility: the close button takes focus as the
  // menu opens, and every link stays reachable by Tab while it fades in.
  useGSAP(
    () => {
      if (!menuOpen || !menu.current) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: MOTION.ease } })
          .from(menu.current, { opacity: 0, y: -12, duration: 0.3 })
          .from(".mmenu-list li", { opacity: 0, y: 16, duration: 0.45, stagger: 0.05 }, "-=0.15")
          .from(".mmenu-foot > *", { opacity: 0, y: 12, duration: 0.4, stagger: 0.05 }, "-=0.3");
      });
    },
    { dependencies: [menuOpen], scope: menu }
  );

  const { contextSafe } = useGSAP({ scope: menu });

  // Closing plays a short fade before the menu leaves the page.
  const closeMenu = contextSafe((returnFocus = true) => {
    if (closing.current) return;
    const finish = () => {
      closing.current = false;
      setMenuOpen(false);
      if (returnFocus) menuButton.current?.focus();
    };
    if (!menu.current || !window.matchMedia(MOTION_OK).matches) {
      finish();
      return;
    }
    closing.current = true;
    gsap.to(menu.current, { opacity: 0, y: -12, duration: MOTION.exit, ease: "power2.in", onComplete: finish });
  });

  useEffect(() => {
    if (!menuOpen) return;

    const dialog = menu.current;
    dialog?.querySelector<HTMLElement>(".mmenu-close")?.focus();
    document.body.style.overflow = "hidden";
    tawk()?.hideWidget?.();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu();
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
    // closeMenu only reads refs, so the listener never goes stale.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [menuOpen]);

  // Links inside the menu navigate at once; the menu fades out on its way.
  const leaveMenu = () => closeMenu(false);

  return (
    <header ref={header} className="nav sky-lines">
      <div className="wrap nav-in">
        <Logo />

        <nav aria-label="Main" className="nav-links">
          {NAV_ITEMS.map(({ href, label }) => (
            <Link key={href} href={href} data-label={label} aria-current={isActive(pathname, href) ? "page" : undefined}>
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
          <div ref={menu} className="mmenu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
            <div className="mmenu-top">
              <Logo onClick={leaveMenu} />
              <button type="button" className="mmenu-close" aria-label="Close menu" onClick={() => closeMenu()}>
                <HiXMark size={22} aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile">
              <ul className="mmenu-list">
                {NAV_ITEMS.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} aria-current={isActive(pathname, href) ? "page" : undefined} onClick={leaveMenu}>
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
              <Link className="btn btn-outline" href="/contact" onClick={leaveMenu}>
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
