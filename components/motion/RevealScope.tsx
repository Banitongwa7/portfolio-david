"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap, MOTION, MOTION_OK, onceInPlace, ScrollTrigger, SplitText, useGSAP } from "./gsap";

// How a block enters as it scrolls into view. Paragraphs and links don't move.
//   data-reveal="title"  plain-text headings: each line rises from behind its
//                        own edge
//   data-reveal="image"  pictures: a hexagon opens over them
//   data-reveal="card"   cards and rows: a quick, short rise in small batches
type Kind = "title" | "image" | "card";

const riseTitle = (el: HTMLElement) => {
  // Split at the last moment, so the line breaks are the ones on screen. The
  // heading gets its plain text back as soon as the lines have landed.
  const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "rise" });
  gsap.set(el, { clearProps: "opacity" });
  gsap.from(split.lines, {
    yPercent: 125,
    duration: MOTION.title.duration,
    ease: MOTION.ease,
    stagger: MOTION.title.stagger,
    onComplete: () => split.revert(),
  });
};

// The site's hexagon, centred in a box: `radius` in % of the box's height,
// `ratio` its width divided by its height.
const hexagon = (radius: number, ratio: number) => {
  const half = (0.866 * radius) / ratio;
  const points = [
    [0, -radius],
    [half, -radius / 2],
    [half, radius / 2],
    [0, radius],
    [-half, radius / 2],
    [-half, -radius / 2],
  ];
  return `polygon(${points.map(([x, y]) => `${(50 + x).toFixed(2)}% ${(50 + y).toFixed(2)}%`).join(",")})`;
};

const openImage = (el: HTMLElement) => {
  const ratio = el.offsetWidth / el.offsetHeight || 1;
  // The hexagon is still whole at 46%; the last radius covers every corner.
  const whole = 46;
  const last = Math.max(130, 60 * ratio);
  const wipe = { p: 0 };
  gsap.to(wipe, {
    p: 1,
    duration: MOTION.image.duration,
    ease: "power3.inOut",
    onUpdate: () => {
      const radius = wipe.p < 0.45 ? (wipe.p / 0.45) * whole : whole + ((wipe.p - 0.45) / 0.55) * (last - whole);
      el.style.clipPath = hexagon(radius, ratio);
    },
    onComplete: () => el.style.removeProperty("clip-path"),
  });
  const picture = el.querySelector("img");
  if (picture) {
    gsap.from(picture, { scale: 1.2, duration: MOTION.image.duration + 0.2, ease: MOTION.ease, clearProps: "transform" });
  }
};

// Reveals every [data-reveal] block of the page as it scrolls into view.
// Pages stay server components: they only mark the blocks and say what they
// are. Blocks already on screen when the page mounts are left as they are, so
// nothing visible blinks out after hydration; page heads have their own CSS
// entrance (styles/site.css). Waiting blocks are transparent, never
// `visibility: hidden`: screen readers and the Tab key still reach them.
export default function RevealScope({ children }: { children: React.ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const reveal = (context: gsap.Context) => {
        const fold = window.innerHeight * 0.92;
        const pending = gsap.utils
          .toArray<HTMLElement>("[data-reveal]")
          .filter((el) => el.getBoundingClientRect().top > fold);
        const of = (kind: Kind) => pending.filter((el) => el.dataset.reveal === kind);

        // context.add() ties what starts later, on scroll, to this page, so
        // leaving the page mid-animation still cleans it up.
        const onEnter = (el: HTMLElement, start: string, play: (el: HTMLElement) => void) =>
          ScrollTrigger.create({ trigger: el, start, once: true, onEnter: () => context.add(() => play(el)) });

        const titles = of("title");
        if (titles.length > 0) gsap.set(titles, { opacity: 0 });
        titles.forEach((el) => onEnter(el, "top 90%", riseTitle));

        of("image").forEach((el) => {
          el.style.clipPath = hexagon(0, 1);
          onEnter(el, "top 82%", openImage);
        });

        const cards = of("card");
        if (cards.length > 0) {
          gsap.set(cards, { opacity: 0, y: MOTION.card.y });
          ScrollTrigger.batch(cards, {
            start: MOTION.card.start,
            once: true,
            onEnter: (batch) =>
              context.add(() =>
                gsap.to(batch, {
                  opacity: 1,
                  y: 0,
                  duration: MOTION.card.duration,
                  ease: MOTION.ease,
                  stagger: MOTION.card.stagger,
                  overwrite: true,
                  clearProps: "opacity,transform",
                })
              ),
          });
        }

        return () => of("image").forEach((el) => el.style.removeProperty("clip-path"));
      };
      const cancel = onceInPlace(() => mm.add(MOTION_OK, reveal));

      // Web fonts and late images move things around: recompute the trigger
      // positions once they have settled.
      const refresh = () => ScrollTrigger.refresh();
      document.fonts?.ready.then(refresh);
      window.addEventListener("load", refresh, { once: true });
      return () => {
        cancel();
        window.removeEventListener("load", refresh);
      };
    },
    { scope, dependencies: [pathname], revertOnUpdate: true }
  );

  return (
    <div ref={scope} className="reveal-scope">
      {children}
    </div>
  );
}
