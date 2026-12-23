import Link from "next/link";
import AllLinks from "@/data/AllLinks";
import { Arrow, Sparkle } from "@/components/site/shapes";
import s from "./home.module.css";

const FAQS = [
  {
    q: "What can you build for my business?",
    a: "Internal business apps on Microsoft Power Platform (Power Apps, Power Automate, Dataverse, Power BI), web apps with Next.js, React and Node.js, mobile apps with React Native, and AI features in Python.",
  },
  {
    q: "Can you improve an existing Power Platform solution?",
    a: "Yes. Share what you have and what slows your team down. I review the apps, flows and data model before suggesting changes.",
  },
  {
    q: "Do you work remotely?",
    a: "Yes. I'm based in Kinshasa, DR Congo (UTC+1) and have worked with teams in Tunisia and France.",
  },
  {
    q: "How do we get started?",
    a: "Fill in the project form with your goals and timeline. I'll reply with questions, a scope and an estimate.",
  },
];

// Native disclosure widgets: keyboard and screen reader support for free,
// and every answer stays in the page for search engines. Answers slide open
// in browsers that can animate to an "auto" height (home.module.css).
export default function Faq() {
  return (
    <section id="faq" className="sec sec-mist" aria-labelledby="faq-title">
      <div className="wrap">
        <h2 id="faq-title" className={`h2 ${s.faqH}`} data-reveal="title">
          Questions clients ask before we start
        </h2>
        <div className={s.faqRow}>
          <aside className={s.ask} aria-labelledby="ask-title" data-reveal="card">
            <Sparkle size={48} fill="rgba(255, 255, 255, 0.55)" className={s.askSpark} />
            <h3 id="ask-title">Have a project in mind?</h3>
            <p>Tell me what you need. I&apos;ll come back with questions, a scope and an estimate.</p>
            <div className={`btn-row ${s.askActions}`}>
              <a className="btn btn-ink" href={AllLinks.needService} target="_blank" rel="noopener noreferrer">
                Start a project<span className="sr"> (opens in a new tab)</span>
                <Arrow />
              </a>
              <Link className="btn btn-white" href="/contact">
                Send a message
              </Link>
            </div>
          </aside>
          <div className={s.faqList}>
            {FAQS.map((item, i) => (
              <details key={item.q} className={s.faqItem} open={i === 0}>
                <summary>
                  {item.q}
                  <span className={s.faqIcon} aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                      <path d="M5 12h14" />
                      <path className={s.faqPlus} d="M12 5v14" />
                    </svg>
                  </span>
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
