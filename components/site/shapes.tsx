import type { CSSProperties } from "react";

// The redesign's decorative vocabulary: a soft hexagon, a four-point sparkle
// and the up-right arrow used on links and buttons. All are decorative.
export const HEX_D =
  "M45 2.5Q50 0 55 2.5L95 22.5Q100 25 100 30L100 70Q100 75 95 77.5L55 97.5Q50 100 45 97.5L5 77.5Q0 75 0 70L0 30Q0 25 5 22.5Z";
export const SPARK_D = "M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z";

// Clip path for photos cut to the hexagon (objectBoundingBox units).
export const HEX_CLIP =
  "M.45 .025 Q.5 0 .55 .025 L.95 .225 Q1 .25 1 .3 L1 .7 Q1 .75 .95 .775 L.55 .975 Q.5 1 .45 .975 L.05 .775 Q0 .75 0 .7 L0 .3 Q0 .25 .05 .225 Z";

type ShapeProps = {
  size?: number | string;
  className?: string;
  style?: CSSProperties;
};

export function Hex({
  size = 100,
  fill = "var(--coral)",
  stroke,
  strokeWidth = 1.2,
  className,
  style,
}: ShapeProps & { fill?: string; stroke?: string; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      className={className}
      style={style}
    >
      <path d={HEX_D} fill={stroke ? "none" : fill} stroke={stroke} strokeWidth={stroke ? strokeWidth : undefined} />
    </svg>
  );
}

export function Sparkle({ size = 32, fill = "var(--azure)", className, style }: ShapeProps & { fill?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false" className={className} style={style}>
      <path d={SPARK_D} fill={fill} />
    </svg>
  );
}

// Two arrows in a small window: when the link or button around them is
// hovered or focused, the first flies out and the second takes its place
// (site.css, .arr).
export function Arrow({ size = 16 }: { size?: number }) {
  return (
    <span className="arr" style={{ width: size, height: size }} aria-hidden="true">
      <ArrowShape />
      <ArrowShape />
    </span>
  );
}

function ArrowShape() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
    >
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

// The small cluster at the right of every sky page head.
export function HeadArt() {
  return (
    <div className="head-art only-wide" aria-hidden="true">
      <Hex size={150} style={{ right: 30, top: 10 }} />
      <Hex size={150} stroke="var(--ink)" style={{ right: 0, top: 40 }} />
      <Sparkle size={40} style={{ left: 10, top: 0 }} />
      <span style={{ left: 50, bottom: 20, width: 12, height: 12, borderRadius: "50%", background: "var(--indigo)" }} />
    </div>
  );
}
