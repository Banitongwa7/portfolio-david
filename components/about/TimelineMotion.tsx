"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/components/motion/gsap";

// The journey timeline: its ink rule draws itself down the sky rule as the
// visitor scrolls through the roles. The rule's length is the --line custom
// property (about.module.css), full by default and for reduced motion.
export default function TimelineMotion({
  className,
  label,
  children,
}: {
  className: string;
  label: string;
  children: React.ReactNode;
}) {
  const list = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          list.current,
          { "--line": 0 },
          {
            "--line": 1,
            ease: "none",
            scrollTrigger: {
              trigger: list.current,
              start: "top 75%",
              end: "bottom 55%",
              scrub: 0.6,
            },
          }
        );
      });
    },
    { scope: list }
  );

  return (
    <ol ref={list} className={className} aria-label={label}>
      {children}
    </ol>
  );
}
