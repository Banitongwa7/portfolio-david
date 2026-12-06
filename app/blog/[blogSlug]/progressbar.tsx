"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/components/motion/gsap";
import s from "@/components/blog/article.module.css";

// Reading progress, pinned to the top of the window. It follows the article
// text only (element `targetId`): empty until the text reaches the screen,
// full once its last line is in view, whatever the footer below adds.
// Images that load late change the text's height, so positions are measured
// again whenever it resizes.
export default function ProgressBar({ targetId }: { targetId: string }) {
  const fill = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const article = document.getElementById(targetId);
      if (!article || !fill.current) return;

      gsap.fromTo(
        fill.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: article,
            start: "top 80%",
            end: "bottom bottom",
            // A light catch-up smooths the bar without lagging behind.
            scrub: 0.3,
          },
        }
      );

      let frame = 0;
      const resized = new ResizeObserver(() => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => ScrollTrigger.refresh());
      });
      resized.observe(article);
      return () => {
        cancelAnimationFrame(frame);
        resized.disconnect();
      };
    },
    { dependencies: [targetId] }
  );

  return (
    <div className={s.progress} aria-hidden="true">
      <span ref={fill} className={s.progressFill} />
    </div>
  );
}
