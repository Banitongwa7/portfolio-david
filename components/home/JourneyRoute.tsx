"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/components/motion/gsap";
import { SPARK_D } from "@/components/site/shapes";
import s from "./home.module.css";

// Matches the breakpoint where the cards become a row to swipe (home.module.css).
const SWIPE = "(max-width: 640px)";
const NEAR = 26; // px around a flag where it grows as the line passes
const PEEK = 0.3; // how much of the line shows before the first swipe

type Point = { x: number; y: number };

// The line of the journey. It leaves the oldest role shown, passes each flag
// ([data-stop]) and lands on the current role, which turns dark on arrival.
// Scrolling the page draws it, like the timeline on the About page. On phones
// the cards are a row to swipe, so the line starts at the current role and
// follows the swipe back in time. With reduced motion it is simply there.
export default function JourneyRoute({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPathElement>(null);
  const tip = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ always: "(min-width: 1px)", motion: MOTION_OK, swipe: SWIPE }, (context) => {
        const route = box.current;
        const path = line.current;
        const star = tip.current;
        if (!route || !path || !star) return;

        const { motion, swipe } = context.conditions as { motion: boolean; swipe: boolean };
        const flags = gsap.utils.toArray<HTMLElement>("[data-stop]", route);
        if (flags.length < 2) return;
        if (!swipe) flags.reverse();

        let length = 0;
        let stops: number[] = [];
        let shown = 1;

        const show = (progress: number) => {
          shown = progress;
          const at = length * progress;
          const { x, y } = path.getPointAtLength(at);
          path.style.strokeDashoffset = `${length - at}`;
          star.setAttribute("transform", `translate(${x - 12} ${y - 12}) rotate(${progress * 360} 12 12)`);
          flags.forEach((flag, i) =>
            flag.toggleAttribute("data-near", motion && progress < 1 && Math.abs(at - stops[i]) < NEAR)
          );
          route.toggleAttribute("data-travelling", motion && !swipe && progress < 0.99);
        };

        // Follows the layout: arcs over a row of cards, a straight line down
        // a column of them.
        const measure = () => {
          const origin = route.getBoundingClientRect();
          const centres = flags.map((flag): Point => {
            const r = flag.getBoundingClientRect();
            return { x: r.left - origin.left + route.scrollLeft + r.width / 2, y: r.top - origin.top + r.height / 2 };
          });
          const column = Math.abs(centres[0].x - centres[1].x) < 2;
          const points = column ? centres : centres.map((p, i) => ({ x: p.x, y: p.y - flags[i].offsetHeight / 2 - 12 }));

          let d = `M${points[0].x} ${points[0].y}`;
          stops = [0];
          points.slice(1).forEach((to, i) => {
            const from = points[i];
            const top = Math.min(from.y, to.y) - (swipe ? 36 : 56);
            d += column ? `L${to.x} ${to.y}` : `C${from.x} ${top} ${to.x} ${top} ${to.x} ${to.y}`;
            path.setAttribute("d", d);
            stops.push(path.getTotalLength());
          });
          length = stops[stops.length - 1];
          path.style.strokeDasharray = `${length} ${length}`;
          show(shown);
        };

        const follow = () => {
          const room = route.scrollWidth - route.clientWidth;
          show(PEEK + (1 - PEEK) * (room > 0 ? route.scrollLeft / room : 1));
        };

        measure();
        if (motion && swipe) {
          follow();
          route.addEventListener("scroll", follow, { passive: true });
        } else if (motion) {
          const trip = { progress: 0 };
          show(0);
          gsap.to(trip, {
            progress: 1,
            ease: "none",
            onUpdate: () => show(trip.progress),
            scrollTrigger: { trigger: route, start: "center 88%", end: "center 50%", scrub: 0.6 },
          });
        }

        const resize = new ResizeObserver(measure);
        resize.observe(route);
        return () => {
          resize.disconnect();
          route.removeEventListener("scroll", follow);
          route.removeAttribute("data-travelling");
          flags.forEach((flag) => flag.removeAttribute("data-near"));
        };
      });
    },
    { scope: box }
  );

  return (
    <div ref={box} className={s.route}>
      {children}
      <svg className={s.routeLine} aria-hidden="true" focusable="false">
        <path ref={line} fill="none" stroke="var(--coral)" strokeWidth="3" strokeLinecap="round" />
        <path ref={tip} d={SPARK_D} fill="var(--azure)" />
      </svg>
    </div>
  );
}
