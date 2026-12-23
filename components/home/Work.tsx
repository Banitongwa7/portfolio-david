import Image from "next/image";
import Link from "next/link";
import AllProjects, { PRACTICES, PRACTICE_SLUG, type Project } from "@/data/AllProjects";
import { Arrow } from "@/components/site/shapes";
import s from "./home.module.css";

const LEAD = "Credit Squares";
const SIDE = ["Synapse HR", "RecycleAI", "DigiLAF"];

// White banners sit on a pale tile so their edge stays visible.
const tileBg = (p: Project) => (p.imageBg.toUpperCase() === "#FFFFFF" ? "#F3F6FA" : p.imageBg);
const find = (name: string) => AllProjects.find((p) => p.name === name);

export default function Work() {
  const lead = find(LEAD) ?? AllProjects[0];
  const side = SIDE.map(find).filter((p): p is Project => Boolean(p));
  const leadLink = lead.link && lead.link !== "#" ? lead.link : null;

  return (
    <section id="work" className="sec sec-mist" aria-labelledby="work-title">
      <div className="wrap">
        <div className={s.headRow}>
          <div>
            <h2 id="work-title" className={s.bigH2} data-reveal="title">
              Selected work
            </h2>
            <p className={s.headText}>{AllProjects.length} projects across three practices.</p>
          </div>
          <Link className="btn btn-outline btn-sm" href="/projects">
            All projects
          </Link>
        </div>

        <div className={s.workRow}>
          <article className={s.lead}>
            <div className={s.leadMedia} style={{ background: lead.imageBg }} data-reveal="image">
              <Image
                src={lead.image}
                alt={`${lead.name} preview`}
                fill
                sizes="(max-width: 900px) 100vw, 700px"
                className={lead.imageFit === "cover" ? s.cover : s.contain}
              />
            </div>
            <div className={s.leadBody}>
              <span className="pill pill-coral">{PRACTICES[lead.practice]}</span>
              <h3>{lead.name}</h3>
              <p>{lead.description}</p>
              <div className={s.leadFoot}>
                <ul className={s.techs}>
                  {lead.stack.map((t) => (
                    <li key={t} className="tech">
                      {t}
                    </li>
                  ))}
                </ul>
                {leadLink ? (
                  <a className={s.textLink} href={leadLink} target="_blank" rel="noopener noreferrer">
                    {lead.linkLabel ?? "View project"}
                    <span className="sr"> for {lead.name} (opens in a new tab)</span>
                    <Arrow />
                  </a>
                ) : (
                  <Link className={s.textLink} href="/projects">
                    See all projects
                    <Arrow />
                  </Link>
                )}
              </div>
            </div>
          </article>

          <ul className={s.side}>
            {side.map((p) => (
              <li key={p.id} data-reveal="card">
                <Link className={s.sideCard} href={`/projects?practice=${PRACTICE_SLUG[p.practice]}`}>
                  <span className={s.thumb} style={{ background: tileBg(p) }}>
                    <span className={s.thumbIn}>
                      <Image src={p.image} alt="" fill sizes="120px" className={s.contain} />
                    </span>
                  </span>
                  <span className={s.sideText}>
                    <span className={s.sideLabel}>{PRACTICES[p.practice]}</span>
                    <span className={s.sideName}>{p.name}</span>
                    <span className={s.sideDesc}>{p.description}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
