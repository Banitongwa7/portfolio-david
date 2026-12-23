import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

// The one place GSAP and its plugins are registered. Client components import
// gsap from here, so the plugins are always registered before first use.
gsap.registerPlugin(useGSAP, ScrollTrigger, Flip, SplitText);

// The site's motion vocabulary: soft, short, no overshoot. CSS mirrors these
// values with the --ease-out, --dur and --dur-fast tokens in styles/site.css.
// Pictures may take their time; cards are quick and start early, so a fast
// scroll never lands on an empty section.
export const MOTION = {
  ease: "power3.out",
  exit: 0.2,
  title: { duration: 0.75, stagger: 0.09 },
  image: { duration: 1.1 },
  card: { duration: 0.35, stagger: 0.06, y: 10, start: "top 98%" },
} as const;

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

// Runs a page's reveal setup once the router has put the page in place, still
// before it is painted. A link to a card (/tools#qr-code-generator) scrolls
// right after the page mounts: measured any earlier, the blocks the visitor
// lands on would count as below the fold and be hidden. Returns the cleanup.
export const onceInPlace = (setup: () => void) => {
  let left = false;
  queueMicrotask(() => {
    if (!left) setup();
  });
  return () => {
    left = true;
  };
};

export { gsap, Flip, ScrollTrigger, SplitText, useGSAP };
