import type { ReactNode } from "react";

// Two icons stacked in one cell: when `active` flips, the shown icon shrinks
// and fades out while the other grows in (styles/site.css, .icon-swap). Both
// stay in the page, so the swap animates both ways and never on first paint.
export default function IconSwap({ active, on, off }: { active: boolean; on: ReactNode; off: ReactNode }) {
  return (
    <span className="icon-swap" data-active={active ? "" : undefined} aria-hidden="true">
      <span className="icon-swap-off">{off}</span>
      <span className="icon-swap-on">{on}</span>
    </span>
  );
}
