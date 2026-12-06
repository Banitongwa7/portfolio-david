"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap, MOTION, MOTION_OK, ScrollTrigger, useGSAP } from "./gsap";

// Reveals every [data-reveal] block of the page as it scrolls into view, in
// small staggered batches. Pages stay server components: they only mark the
// blocks to reveal. Blocks already on screen when the page mounts are left as
// they are, so nothing visible blinks out after hydration; page heads have
// their own CSS entrance (styles/site.css).
export default function RevealScope({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const fold = window.innerHeight * 0.92;
        const pending = gsap.utils
          .toArray<HTMLElement>("[data-reveal]")
          .filter((el) => el.getBoundingClientRect().top > fold);
        if (pending.length === 0) return;

        gsap.set(pending, { autoAlpha: 0, y: MOTION.y });
        ScrollTrigger.batch(pending, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: MOTION.duration,
              ease: MOTION.ease,
              stagger: MOTION.stagger,
              overwrite: true,
              clearProps: "opacity,visibility,transform",
            }),
        });
      });

      // Web fonts and late images move things around: recompute the trigger
      // positions once they have settled.
      const refresh = () => ScrollTrigger.refresh();
      document.fonts?.ready.then(refresh);
      window.addEventListener("load", refresh, { once: true });
      return () => window.removeEventListener("load", refresh);
    },
    { scope, dependencies: [pathname], revertOnUpdate: true }
  );

  return (
    <div ref={scope} className="reveal-scope">
      {children}
    </div>
  );
}
