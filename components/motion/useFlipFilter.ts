"use client";

import { useRef } from "react";
import { Flip, gsap, MOTION, MOTION_OK, onceInPlace, ScrollTrigger, useGSAP } from "./gsap";

const ITEM = "[data-flip-id]";

// Motion for a filterable grid of cards (projects, tools, articles).
// - On mount, cards below the fold rise in as they scroll into view.
// - When a filter changes, the cards that stay glide to their new place and
//   the ones that appear fade in.
// Call capture() right before the state update that changes the list, and
// give every card a stable data-flip-id. `filterKey` is anything that changes
// with the filters. Nothing moves for visitors who ask for reduced motion.
export function useFlipFilter<T extends HTMLElement>(filterKey: string) {
  const scope = useRef<T>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const reveals = useRef<ScrollTrigger[]>([]);

  const cards = () => (scope.current ? gsap.utils.toArray<HTMLElement>(scope.current.querySelectorAll(ITEM)) : []);

  // Scroll reveal for the first render.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const reveal = () => {
        const fold = window.innerHeight * 0.92;
        const pending = cards().filter((el) => el.getBoundingClientRect().top > fold);
        if (pending.length === 0) return;

        gsap.set(pending, { opacity: 0, y: MOTION.card.y });
        reveals.current = ScrollTrigger.batch(pending, {
          start: MOTION.card.start,
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: MOTION.card.duration,
              ease: MOTION.ease,
              stagger: MOTION.card.stagger,
              overwrite: true,
              clearProps: "opacity,transform",
            }),
        });
      };
      return onceInPlace(() => mm.add(MOTION_OK, reveal));
    },
    { scope }
  );

  // Records where every card sits before the list changes. Cards still
  // waiting for their scroll reveal are shown at once, so the reveal can't
  // cut into the glide. It starts no animation itself, so it needs no
  // contextSafe wrapper; the glide runs in the useGSAP below.
  const capture = () => {
    if (!window.matchMedia(MOTION_OK).matches) return;
    reveals.current.forEach((trigger) => trigger.kill());
    reveals.current = [];
    const all = cards();
    gsap.killTweensOf(all);
    gsap.set(all, { clearProps: "opacity,transform" });
    flipState.current = Flip.getState(all);
  };

  useGSAP(
    () => {
      const from = flipState.current;
      flipState.current = null;
      if (!from) return;

      Flip.from(from, {
        targets: cards(),
        duration: 0.5,
        ease: "power2.inOut",
        onEnter: (entering) =>
          gsap.fromTo(
            entering,
            { autoAlpha: 0, scale: 0.96 },
            { autoAlpha: 1, scale: 1, duration: 0.4, ease: MOTION.ease, delay: 0.1, clearProps: "opacity,visibility,transform" }
          ),
        onComplete: () => ScrollTrigger.refresh(),
      });
    },
    { scope, dependencies: [filterKey] }
  );

  return { scope, capture };
}
