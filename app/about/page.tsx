import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import AllLinks from "@/data/AllLinks";
import Experience from "@/data/Experience";
import Skills from "@/data/Skills";
import EndCta from "@/components/site/EndCta";
import TimelineMotion from "@/components/about/TimelineMotion";
import { Arrow, Hex, Sparkle } from "@/components/site/shapes";
import { formatRange, formatRole } from "@/utils/format";
import portrait from "@/public/assets/profile2.jpg";
import s from "@/components/about/about.module.css";

// Readable labels for a few skill names stored in data/Skills.tsx.
const LABELS: Record<string, string> = {
  "Next JS": "Next.js",
  "React JS": "React",
  "Node JS": "Node.js",
  PowerFx: "Power Fx",
  Automatization: "Automation",
  "Database SQL & NoSQL": "SQL & NoSQL databases",
};

// Line icons for the four skill areas.
const iconProps = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
} as const;

const GROUPS = [
  {
    title: "Web and mobile",
    tone: s.areaSky,
    icon: (
      <svg {...iconProps}>
        <rect x="2" y="4" width="15" height="11" rx="2" />
        <rect x="15" y="9" width="7" height="12" rx="1.5" />
        <path d="M6 19h6" />
      </svg>
    ),
    text: "Interfaces and APIs for products people use every day, on the web and on phones.",
    names: ["Next JS", "React JS", "React Native", "TypeScript", "Node JS", "Tailwind CSS", "Bootstrap", "UI/UX Design"],
  },
  {
    title: "Business apps",
    tone: s.areaPeach,
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="7" rx="2" />
        <rect x="3" y="14" width="7" height="7" rx="2" />
        <path d="M17.5 14v7M14 17.5h7" />
      </svg>
    ),
    text: "Low-code apps and automated flows that replace manual work inside companies.",
    names: ["Power Platform", "PowerFx", "Microsoft", "Automatization"],
  },
  {
    title: "Data and AI",
    tone: s.areaSun,
    icon: (
      <svg {...iconProps}>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
        <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
      </svg>
    ),
    text: "Models, dashboards and the databases behind them.",
    names: ["Artificial Intelligence", "Python", "Data Visualization", "Database SQL & NoSQL"],
  },
  {
    title: "Cloud and workflow",
    tone: s.areaLilac,
    icon: (
      <svg {...iconProps}>
        <path d="M17.5 19H7a5 5 0 1 1 1.6-9.7A6 6 0 0 1 20 11.5a3.75 3.75 0 0 1-2.5 7.5z" />
      </svg>
    ),
    text: "The environment that keeps projects versioned, deployed and running.",
    names: ["Cloud Computing", "Git", "Linux"],
  },
];

const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

// "Tunis, Tunisia" -> city "Tunis", country "Tunisia"; "France" is both.
const city = (location: string) => location.split(",")[0].trim();
const country = (location: string) => location.split(",").pop()!.trim();

// "04/2026 - Now" -> "April 2026"
const startMonth = (range: string) => {
  const match = range.match(/^(\d{1,2})\/(\d{4})/);
  return match ? `${MONTHS[Number(match[1]) - 1]} ${match[2]}` : range;
};

export default function About() {
  // Every skill lands in a group; anything new falls into the last one.
  const grouped = GROUPS.map((g) => ({ ...g, skills: Skills.filter((sk) => g.names.includes(sk.name)) }));
  const ungrouped = Skills.filter((sk) => !GROUPS.some((g) => g.names.includes(sk.name)));
  grouped[grouped.length - 1].skills.push(...ungrouped);

  const current = Experience.find((e) => /now/i.test(e.date));
  const first = Experience[Experience.length - 1];
  const firstYear = first.date.match(/\d{4}/)?.[0];
  const latest = current ?? Experience[0];

  // Countries in the order they appear in the data, with how many roles each.
  const countries = new Map<string, { flag: StaticImageData; count: number }>();
  for (const exp of Experience) {
    const name = country(exp.location);
    const entry = countries.get(name);
    if (entry) entry.count += 1;
    else countries.set(name, { flag: exp.icon, count: 1 });
  }
  const byCount = [...countries].sort((a, b) => b[1].count - a[1].count);

  return (
    <>
      <section className={`sky-lines ${s.hero}`} aria-labelledby="page-title">
        <div className={`wrap ${s.heroIn}`}>
          <div className={s.heroCopy}>
            <h1 id="page-title" className="h-display">
              Hi, I&apos;m David Banitongwa
            </h1>
            <p className="lead">
              A software engineer who designs and builds modern digital solutions, from dynamic websites to
              intelligent business applications. My work spans Next.js, React, React Native, TypeScript, Node.js,
              Python, databases and the Microsoft Power Platform, along with AI, data and cloud technologies.
            </p>
            <div className={`btn-row ${s.actions}`}>
              <a className="btn btn-ink" href={AllLinks.needService} target="_blank" rel="noopener noreferrer">
                Start a project<span className="sr"> (opens in a new tab)</span>
                <Arrow />
              </a>
              <Link className="btn btn-outline" href="/contact">
                Send a message
              </Link>
            </div>
          </div>
          <div className={s.portrait}>
            <Hex className={s.portraitHex} />
            <span className={s.portraitSun} aria-hidden="true" />
            <span className={s.photo}>
              <Image
                src={portrait}
                alt="David Banitongwa smiling"
                fill
                preload
                sizes="(max-width: 448px) 76vw, 304px"
                placeholder="blur"
              />
            </span>
            <Sparkle className={s.portraitSpark} size={40} />
            <span className={s.portraitDot} aria-hidden="true" />
          </div>
        </div>
      </section>

      <div className={s.factsWrap}>
        <dl className={s.facts} data-reveal="card">
          <div className={s.fact}>
            <dt>Based in</dt>
            <dd>{latest.location}</dd>
          </div>
          {current && (
            <div className={s.fact}>
              <dt>Currently</dt>
              <dd>
                {formatRole(current.position)} at {current.company}, since {startMonth(current.date)}
              </dd>
            </div>
          )}
          <div className={s.fact}>
            <dt>Experience</dt>
            <dd>
              {Experience.length} experiences since {firstYear}
            </dd>
            <dd className={s.flags}>
              {[...countries].map(([name, { flag }]) => (
                <Image key={name} src={flag} alt={name} width={24} height={17} />
              ))}
            </dd>
          </div>
          <div className={s.fact}>
            <dt>Languages</dt>
            <dd>French, native. English, professional</dd>
          </div>
          <div className={s.fact}>
            <dt>Status</dt>
            <dd className={s.status}>Open to new projects</dd>
          </div>
        </dl>
      </div>

      <section className={s.skills} aria-labelledby="skills-title">
        <div className="wrap">
          <div className={s.skillsHead}>
            <h2 id="skills-title" className="h2" data-reveal="title">
              {Skills.length} skills across {grouped.length} areas
            </h2>
            <p>One toolkit for products, one for business processes, and the data and cloud work underneath both.</p>
          </div>
          <div className={s.areas}>
            {grouped.map((group) => (
              <article key={group.title} className={`${s.area} ${group.tone}`} data-reveal="card">
                <div className={s.areaTop}>
                  <span className={s.areaIcon}>{group.icon}</span>
                  <span className={s.areaCount}>{plural(group.skills.length, "skill")}</span>
                </div>
                <h3>{group.title}</h3>
                <p>{group.text}</p>
                <ul>
                  {group.skills.map((skill) => (
                    <li key={skill.id}>{LABELS[skill.name] ?? skill.name}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="professional-journey" className={`sec-sky ${s.journey}`} aria-labelledby="journey-title">
        <div className={`wrap ${s.journeyIn}`}>
          <div className={s.journeyCopy}>
            <h2 id="journey-title" className="h2" data-reveal="title">
              From {city(first.location)} to {city(latest.location)}:{" "}
              {WORDS[Experience.length] ?? Experience.length} experiences since {firstYear}
            </h2>
            <p>
              Full-time roles, an internship at Biware that turned into a consulting job, and freelance work for a
              platform based in France.
            </p>
            <ul className={s.countries} aria-label="Experiences by country">
              {byCount.map(([name, { flag, count }]) => (
                <li key={name}>
                  <Image src={flag} alt="" width={32} height={22} />
                  <span className={s.countryName}>{name}</span>
                  <span className={s.countryCount}>{plural(count, "experience")}</span>
                </li>
              ))}
            </ul>
          </div>
          <TimelineMotion className={s.timeline} label="Roles, most recent first">
            {Experience.map((exp) => {
              const now = /now/i.test(exp.date);
              return (
                <li key={exp.id} className={now ? `${s.role} ${s.now}` : s.role} data-reveal="card">
                  <span className={s.dot} aria-hidden="true" />
                  <p className={s.date}>
                    {formatRange(exp.date)}
                    {now && <span className={s.badge}>Current</span>}
                  </p>
                  <h3>{formatRole(exp.position)}</h3>
                  <p className={s.meta}>
                    <Image src={exp.icon} alt="" width={20} height={14} />
                    {exp.company}, {city(exp.location)}
                  </p>
                </li>
              );
            })}
          </TimelineMotion>
        </div>
      </section>

      <EndCta
        title="Want to build something together?"
        text="Tell me about your project and I'll come back with questions, a scope and an estimate."
      />
    </>
  );
}
