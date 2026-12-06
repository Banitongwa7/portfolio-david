import Image from "next/image";
import Experience from "@/data/Experience";
import Photo from "../../public/assets/profile2.jpg";
import s from "./home.module.css";

const PRACTICES = [
  {
    title: "Power Platform",
    text: "Business apps that replace spreadsheets and email chains: credit scoring, CRM pipelines and idea management.",
    tile: s.tileSky,
    icon: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="7" rx="2" />
        <rect x="3" y="14" width="7" height="7" rx="2" />
        <path d="M17.5 14v7M14 17.5h7" />
      </>
    ),
  },
  {
    title: "Web & Mobile",
    text: "Product interfaces and the APIs behind them, from an HR engagement platform to an investor network for Francophone Africa.",
    tile: s.tilePeach,
    icon: (
      <>
        <rect x="2" y="4" width="15" height="11" rx="2" />
        <rect x="15" y="9" width="7" height="12" rx="1.5" />
        <path d="M6 19h6" />
      </>
    ),
  },
  {
    title: "AI & Data",
    text: "Models and copilots wrapped in tools people can use: waste sorting, emotion detection in text, a virtual friend.",
    tile: s.tileSun,
    icon: (
      <>
        <path d="M12 3l1.8 4.6L18 9l-4.2 1.4L12 15l-1.8-4.6L6 9l4.2-1.4z" />
        <path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />
      </>
    ),
  },
];

export default function About() {
  const firstYear = Experience[Experience.length - 1].date.match(/\d{4}/)?.[0];

  return (
    <section id="about" className={s.aboutSec} aria-labelledby="about-title">
      <div className="wrap">
        <h2 id="about-title" className={`${s.bigH2} ${s.center}`} data-reveal>
          About me
        </h2>
        <div className={s.aboutRow}>
          <div className={s.aboutFacts} data-reveal>
            <div>
              <h3>Biography</h3>
              <p>I turn manual business processes into apps that run themselves, and build the web products around them.</p>
            </div>
            <div>
              <h3>Based in</h3>
              <p>Kinshasa, DR&nbsp;Congo. Working in French and English.</p>
            </div>
            <dl className={s.aboutStats}>
              <div>
                <dt>Experiences since {firstYear}</dt>
                <dd>{Experience.length}</dd>
              </div>
              <div>
                <dt>Countries using DigiLAF</dt>
                <dd>5</dd>
              </div>
            </dl>
          </div>

          <div className={s.aboutPhoto} data-reveal>
            <span className={s.shapeCoral} aria-hidden="true" />
            <span className={s.shapePeach} aria-hidden="true" />
            <span className={s.shapeSky} aria-hidden="true" />
            <div className={s.aboutImg}>
              <Image src={Photo} alt="David Banitongwa smiling" fill placeholder="blur" sizes="(max-width: 520px) 70vw, 300px" />
            </div>
          </div>

          <ul className={s.practices}>
            {PRACTICES.map((p) => (
              <li key={p.title} data-reveal>
                <span className={`${s.tile} ${p.tile}`} aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {p.icon}
                  </svg>
                </span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <p className={s.toolkit} data-reveal>
          My toolkit has two sides: Next.js, React, Node.js and Python for products; Power Apps, Power Automate, Dataverse
          and Power BI for business processes.
        </p>
      </div>
    </section>
  );
}
