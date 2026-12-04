import Link from "next/link";
import AllLinks from "@/data/AllLinks";
import AllProjects from "@/data/AllProjects";
import { SOCIALS } from "@/components/site/socials";
import { Arrow } from "@/components/site/shapes";
import ConsentSettingsButton from "@/components/site/ConsentSettingsButton";

export const EMAIL = "davidbanitongwa@gmail.com";

const PAGES = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/tools", label: "Tools" },
  { href: "/quote", label: "Quote of the day" },
  { href: "/contact", label: "Contact" },
];

const FEATURED = ["Credit Squares", "Synapse HR", "RecycleAI", "OpenOCR"];

export default function Footer() {
  const projects = FEATURED.map((name) => AllProjects.find((p) => p.name === name)).filter(
    (p): p is (typeof AllProjects)[number] => Boolean(p && p.link && p.link !== "#")
  );

  return (
    <footer className="foot">
      <h2 className="sr">Site links</h2>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <Link href="/" className="logo" aria-label="David Banitongwa, home">
              <span className="logo-mark" aria-hidden="true">
                D
              </span>
              <span className="logo-word" aria-hidden="true">
                David<span>.</span>
              </span>
            </Link>
            <p>Software engineer and Microsoft Power Platform developer based in Kinshasa, DR&nbsp;Congo.</p>
            <ul className="round-links">
              {SOCIALS.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`} title={label}>
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Footer" className="foot-col">
            <h3>Pages</h3>
            {PAGES.map(({ href, label }) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="foot-col">
            <h3>Projects</h3>
            {projects.map((p) => (
              <a key={p.id} href={p.link} target="_blank" rel="noopener noreferrer">
                {p.name}
              </a>
            ))}
          </div>
          <div className="foot-col">
            <h3>Contact</h3>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <span>Kinshasa, DR&nbsp;Congo</span>
            <a className="foot-accent" href={AllLinks.needService} target="_blank" rel="noopener noreferrer">
              Start a project<span className="sr"> (opens in a new tab)</span>
              <Arrow size={14} />
            </a>
          </div>
        </div>
        <div className="foot-legal">
          <p>© {new Date().getFullYear()} David Banitongwa</p>
          <div className="foot-legal-links">
            <ConsentSettingsButton />
            <span className="round-links">
              <a href="#top" aria-label="Back to top">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 19V5" />
                  <path d="M6 11l6-6 6 6" />
                </svg>
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
