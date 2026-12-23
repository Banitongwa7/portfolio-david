import Link from "next/link";
import AllLinks from "@/data/AllLinks";
import { Arrow, HEX_D, SPARK_D } from "./shapes";

// The coral closing card of an inner page. By default it offers the two
// site-wide actions: start a project (the services form) or send a message.
// Pass children to replace the buttons. The card rises in as it scrolls into
// view, and its shapes turn slightly while it crosses the screen (site.css).
export default function EndCta({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="end" aria-labelledby="end-title">
      <div className="end-card" data-reveal="card">
        <svg className="end-thin" width="320" height="320" viewBox="0 0 100 100" aria-hidden="true" focusable="false" style={{ right: -70, top: -90 }}>
          <path d={HEX_D} fill="none" stroke="var(--peach)" strokeWidth="1.4" />
        </svg>
        <svg width="220" height="220" viewBox="0 0 100 100" aria-hidden="true" focusable="false" style={{ right: 120, bottom: -150 }}>
          <path d={HEX_D} fill="var(--peach-band)" />
        </svg>
        <svg className="end-thin" width="30" height="30" viewBox="0 0 24 24" aria-hidden="true" focusable="false" style={{ right: "30%", top: "22%" }}>
          <path d={SPARK_D} fill="#fff" />
        </svg>
        <div className="end-in">
          <div className="end-copy">
            <h2 id="end-title" className="h2">
              {title}
            </h2>
            <p>{text}</p>
          </div>
          <div className="end-actions btn-row">
            {children ?? (
              <>
                <a className="btn btn-ink" href={AllLinks.needService} target="_blank" rel="noopener noreferrer">
                  Start a project<span className="sr"> (opens in a new tab)</span>
                  <Arrow />
                </a>
                <Link className="btn btn-outline" href="/contact">
                  Send a message
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
