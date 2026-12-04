import Image from "next/image";
import Link from "next/link";
import AllProjects from "@/data/AllProjects";
import AllTools from "@/data/AllTools";
import Experience from "@/data/Experience";
import { Arrow, HEX_CLIP, HEX_D, Sparkle } from "@/components/site/shapes";
import Portrait from "../../public/assets/david.jpg";
import s from "./home.module.css";

const TEAMS = ["Sofibanque", "Biware", "Synapse HR", "BhetiConnect", "ITC", "Tunisian Customs"];

// The site's one entrance animation runs here, in CSS, from the first paint:
// the words settle in, then the portrait rises (see home.module.css).
export default function Hero() {
  const firstYear = Number(Experience[Experience.length - 1].date.match(/\d{4}/)?.[0]);
  const stats = [
    { value: new Date().getFullYear() - firstYear, label: "Years building software" },
    { value: AllProjects.length, label: "Projects shipped" },
    { value: AllTools.length, label: "Free web tools" },
  ];

  return (
    <>
      <section className={`sky-lines ${s.hero}`} aria-labelledby="hero-title">
        <div className={`wrap ${s.heroIn}`}>
          <div className={s.heroCopy}>
            <p className={s.hello}>
              Say hello to <span>David Banitongwa</span>
            </p>
            <h1 id="hero-title" className={s.h1}>
              Software <br />
              Engineer
            </h1>
            <p className={s.heroSub}>
              Also a Microsoft Power Platform developer. I build business apps, web products and AI tools from Kinshasa,
              for teams in Africa and Europe.
            </p>
            <div className={s.ctas}>
              <Link className="btn btn-ink" href="/projects">
                View my work
                <Arrow />
              </Link>
              <Link className="btn btn-outline" href="/contact">
                Send a message
              </Link>
            </div>
            <dl className={s.stats}>
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className={s.portrait}>
            <svg width="0" height="0" aria-hidden="true" className={s.defs}>
              <defs>
                <clipPath id="hero-hex" clipPathUnits="objectBoundingBox">
                  <path d={HEX_CLIP} />
                </clipPath>
              </defs>
            </svg>
            <div className={s.portraitBox}>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className={s.hexBack}>
                <path d={HEX_D} fill="var(--coral)" />
              </svg>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className={s.hexLine}>
                <path d={HEX_D} fill="none" stroke="var(--coral-soft)" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
              </svg>
              <div className={s.photo} style={{ clipPath: "url(#hero-hex)" }}>
                <Image
                  src={Portrait}
                  alt="Portrait of David Banitongwa"
                  fill
                  preload
                  placeholder="blur"
                  sizes="(max-width: 520px) 84vw, 400px"
                />
              </div>
            </div>
            <Sparkle size={46} className={s.spark1} />
            <span className={s.dot1} aria-hidden="true" />
            <span className={s.dot2} aria-hidden="true" />
            <Sparkle size={28} fill="var(--pink)" className={s.spark2} />
            <figcaption className={s.open}>
              <span className={s.live} aria-hidden="true" />
              Open to new projects
            </figcaption>
          </figure>
        </div>
      </section>

      <div className={s.band}>
        <span className={s.bandBack} aria-hidden="true" />
        <div className={s.bandIn}>
          <div className={`wrap ${s.bandRow}`}>
            <p>Teams I&apos;ve built with</p>
            <ul>
              {TEAMS.map((team) => (
                <li key={team}>{team}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
