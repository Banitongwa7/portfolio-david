import Link from "next/link";
import { Hex, Sparkle } from "@/components/site/shapes";
import s from "./status.module.css";

const SHORTCUTS = [
  { href: "/projects", label: "Projects" },
  { href: "/tools", label: "Tools" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// The sky section of the 404 page (app/not-found.tsx) and the error page
// (app/error.tsx): a big decorative code, the message, the page's actions
// and shortcuts to the main pages. No hooks, so the client error page can
// use it too.
export default function StatusHero({
  code,
  title,
  text,
  children,
}: {
  code: string;
  title: string;
  text: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`sky-lines ${s.status}`} aria-labelledby="page-title">
      <div className={`wrap ${s.inner}`}>
        <div className={s.art} aria-hidden="true">
          <Hex className={s.hexFill} />
          <Hex className={s.hexLine} stroke="var(--ink)" strokeWidth={1} />
          <span className={code.length > 3 ? `${s.code} ${s.codeLong}` : s.code}>{code}</span>
          <Sparkle className={s.sparkBlue} size={44} />
          <Sparkle className={s.sparkPink} size={28} fill="var(--pink)" />
          <span className={s.dot} />
        </div>
        <div className={s.copy}>
          <h1 id="page-title" className="h-display">
            {title}
          </h1>
          <p className="lead">{text}</p>
          <div className={s.actions}>{children}</div>
          <nav className={s.shortcuts} aria-labelledby="shortcuts-title">
            <h2 id="shortcuts-title">Or go straight to</h2>
            <ul>
              {SHORTCUTS.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
