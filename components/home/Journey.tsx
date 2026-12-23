import Image from "next/image";
import Link from "next/link";
import Experience from "@/data/Experience";
import { formatRange, formatRole } from "@/utils/format";
import { Arrow } from "@/components/site/shapes";
import JourneyRoute from "./JourneyRoute";
import s from "./home.module.css";

const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
const SHOWN = 4;

// Four cards in a row on desktop, a short timeline on tablets, and a row to
// swipe through on phones (home.module.css). A line travels between the flags
// (JourneyRoute.tsx).
export default function Journey() {
  const firstYear = Experience[Experience.length - 1].date.match(/\d{4}/)?.[0];
  const count = WORDS[Experience.length] ?? String(Experience.length);

  return (
    <section id="journey" className="sec sec-sky" aria-labelledby="journey-title">
      <div className="wrap">
        <h2 id="journey-title" className={`h2 ${s.center} ${s.narrow}`} data-reveal="title">
          From Tunis to Kinshasa: {count} experiences since {firstYear}.
        </h2>
        <JourneyRoute>
          <ul className={s.jobs}>
            {Experience.slice(0, SHOWN).map((exp) => {
              const current = /now/i.test(exp.date);
              const country = exp.location.split(",").pop()?.trim() ?? exp.location;
              return (
                <li key={exp.id} className={current ? `${s.job} ${s.jobNow}` : s.job}>
                  <div className={s.jobTop}>
                    <Image className={s.flag} src={exp.icon} alt={country} width={38} height={38} data-stop />
                    {current && (
                      <span className={s.nowPill}>
                        <span className={s.live} aria-hidden="true" />
                        Current
                      </span>
                    )}
                  </div>
                  <p className={s.jobCo}>
                    {exp.company}, {exp.location.split(",")[0]}
                  </p>
                  <h3 className={s.jobRole}>{formatRole(exp.position)}</h3>
                  <p className={s.jobDate}>{formatRange(exp.date)}</p>
                </li>
              );
            })}
          </ul>
        </JourneyRoute>
        <p className={s.center}>
          <Link className={s.textLink} href="/about#professional-journey">
            See the full journey
            <Arrow />
          </Link>
        </p>
      </div>
    </section>
  );
}
