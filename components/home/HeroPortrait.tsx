"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/components/motion/gsap";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";
const clamp = gsap.utils.clamp(-1, 1);

// The portrait notices the visitor. Its layers (the coral hexagon, the photo,
// the outline and the small shapes) sit at different depths and shift by
// --px / --py times their own --k (home.module.css). With a mouse the two
// values follow the pointer across the hero; on touch screens they follow the
// scroll. Nothing moves on its own except one slow turn after the entrance.
export default function HeroPortrait({ className, children }: { className: string; children: React.ReactNode }) {
  const figure = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = figure.current;
      const hero = el?.closest("section");
      if (!el || !hero) return;

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const at = { x: 0, y: 0 };
        const apply = () => {
          el.style.setProperty("--px", at.x.toFixed(3));
          el.style.setProperty("--py", at.y.toFixed(3));
        };
        const reset = () => {
          el.style.removeProperty("--px");
          el.style.removeProperty("--py");
        };

        if (!window.matchMedia(FINE_POINTER).matches) {
          gsap.fromTo(
            at,
            { x: -0.35, y: 0.9 },
            {
              x: 0.35,
              y: -0.9,
              ease: "none",
              onUpdate: apply,
              scrollTrigger: { trigger: el, start: "clamp(top bottom)", end: "clamp(bottom top)", scrub: 0.6 },
            }
          );
          return reset;
        }

        const toX = gsap.quickTo(at, "x", { duration: 0.7, ease: "power3", onUpdate: apply });
        const toY = gsap.quickTo(at, "y", { duration: 0.7, ease: "power3", onUpdate: apply });

        // One turn around the photo shows the depth; the first move of the
        // pointer takes over.
        const turn = { k: 0 };
        const orbit = gsap.to(turn, {
          k: 1,
          delay: 1.5,
          duration: 2.6,
          ease: "none",
          onUpdate: () => {
            const angle = turn.k * Math.PI * 2;
            const reach = Math.sin(turn.k * Math.PI);
            toX(Math.sin(angle) * reach);
            toY(-Math.cos(angle) * reach * 0.8);
          },
        });

        const follow = (e: PointerEvent) => {
          orbit.kill();
          const box = el.getBoundingClientRect();
          toX(clamp((e.clientX - box.left - box.width / 2) / box.width));
          toY(clamp((e.clientY - box.top - box.height / 2) / box.height));
        };
        const rest = () => {
          toX(0);
          toY(0);
        };
        hero.addEventListener("pointermove", follow);
        hero.addEventListener("pointerleave", rest);
        return () => {
          hero.removeEventListener("pointermove", follow);
          hero.removeEventListener("pointerleave", rest);
          reset();
        };
      });
    },
    { scope: figure }
  );

  return (
    <figure ref={figure} className={className}>
      {children}
    </figure>
  );
}
