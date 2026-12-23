"use client";

import { useRef } from "react";
import { Sparkle } from "@/components/site/shapes";
import { gsap, MOTION_OK, useGSAP } from "@/components/motion/gsap";
import s from "./home.module.css";

// The names repeat so the ribbon is full from edge to edge on any screen. One
// group is real; the copies are hidden from screen readers.
const GROUPS = 5;
const REAL = 1;
const SPARKS = ["var(--coral)", "var(--azure)", "var(--pink)"];

// How far the names slide for each pixel scrolled.
const PACE = 0.55;

// The ink ribbon over the hero's bottom edge. The names travel with the
// visitor's scroll and lean a little when it is fast; they stop when the
// scroll stops, so there is nothing to pause.
export default function TeamsRibbon({ label, teams }: { label: string; teams: string[] }) {
  const band = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const lean = gsap.quickTo(row.current, "skewX", { duration: 0.4, ease: "power3" });
        const straighten = gsap.delayedCall(0.12, () => lean(0)).pause();

        gsap.to(row.current, {
          x: () => -PACE * (window.innerHeight + (band.current?.offsetHeight ?? 0)),
          ease: "none",
          scrollTrigger: {
            trigger: band.current,
            start: "clamp(top bottom)",
            end: "bottom top",
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              lean(gsap.utils.clamp(-7, 7, self.getVelocity() / 300));
              straighten.restart(true);
            },
          },
        });
      });
    },
    { scope: band }
  );

  return (
    <div ref={band} className={s.band}>
      <span className={s.bandBack} aria-hidden="true" />
      <div className={s.bandIn}>
        <div className={s.bandRest}>
          <div ref={row} className={s.bandRow}>
            {Array.from({ length: GROUPS }, (_, group) => (
              <div key={group} className={s.bandGroup} aria-hidden={group === REAL ? undefined : true}>
                <p>{label}</p>
                <ul>
                  {teams.map((team, i) => (
                    <li key={team}>
                      <Sparkle size={18} fill={SPARKS[i % SPARKS.length]} />
                      {team}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
