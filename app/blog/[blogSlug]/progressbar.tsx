"use client";

import { useEffect, useRef } from "react";
import s from "@/components/blog/article.module.css";

// Reading progress, pinned to the top of the window. It follows the scroll
// position (a passive listener, at most one update per frame); nothing
// animates on its own.
export default function ProgressBar() {
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (fill.current) fill.current.style.transform = `scaleX(${ratio})`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div className={s.progress} aria-hidden="true">
      <span ref={fill} className={s.progressFill} />
    </div>
  );
}
