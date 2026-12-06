import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// The one place GSAP and its plugins are registered. Client components import
// gsap from here, so the plugins are always registered before first use.
gsap.registerPlugin(useGSAP, ScrollTrigger, Flip);

// The site's motion vocabulary: soft, short, no overshoot. CSS mirrors these
// values with the --ease-out, --dur and --dur-fast tokens in styles/site.css.
export const MOTION = {
  duration: 0.7,
  ease: "power3.out",
  y: 24,
  stagger: 0.08,
  exit: 0.2,
} as const;

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export { gsap, Flip, ScrollTrigger, useGSAP };
