import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { HEX_D, SPARK_D } from "@/components/site/shapes";

// Shared look of the share images (app/opengraph-image.tsx and the blog's),
// matching the site: sky background with its two rules, ink type, coral
// hexagons. Satori reads woff/ttf only, so the cards use the Archivo files in
// assets/fonts (OFL licensed) rather than the site's Google fonts.

export const OG_SIZE = { width: 1200, height: 630 };

export const OG = {
  sky: "#E3F0FA",
  skyLine: "#CBDDEE",
  skyLine2: "#D6E6F3",
  ink: "#1D1D27",
  body: "#4F5866",
  coral: "#F27A5E",
  coralText: "#C9472B",
  coralSoft: "#F7A28E",
  chip: "#FDE6DF",
  chipInk: "#A63A22",
  peach: "#FFD8C7",
  azure: "#2B95E9",
  indigo: "#5B5FD9",
  white: "#FFFFFF",
};

const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));

export async function loadOgFonts() {
  const [bold, medium] = await Promise.all([font("archivo-800.woff"), font("archivo-500.woff")]);
  return [
    { name: "Archivo", data: bold, weight: 800 as const, style: "normal" as const },
    { name: "Archivo", data: medium, weight: 500 as const, style: "normal" as const },
  ];
}

// The "D" mark and "David." word from the navigation.
export function OgLogo() {
  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 52,
          height: 52,
          borderRadius: 52,
          backgroundColor: OG.ink,
          color: OG.white,
          fontSize: 28,
          fontWeight: 800,
        }}
      >
        D
      </div>
      <div style={{ display: "flex", marginLeft: 14, fontSize: 34, fontWeight: 800, color: OG.ink }}>
        David
        <div style={{ display: "flex", color: OG.coral }}>.</div>
      </div>
    </div>
  );
}

// The two vertical rules every sky header carries.
export function OgSkyLines({ width }: { width: number }) {
  return (
    <>
      <div style={{ position: "absolute", left: width * 0.63, top: 0, width: 2, height: OG_SIZE.height, backgroundColor: OG.skyLine }} />
      <div style={{ position: "absolute", left: width * 0.9, top: 0, width: 2, height: OG_SIZE.height, backgroundColor: OG.skyLine2 }} />
    </>
  );
}

export function OgHex({ size, fill, stroke, style }: { size: number; fill?: string; stroke?: string; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", ...style }}>
      <path d={HEX_D} fill={stroke ? "none" : fill} stroke={stroke} strokeWidth={stroke ? 1.2 : undefined} />
    </svg>
  );
}

export function OgSparkle({ size, fill, style }: { size: number; fill: string; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ position: "absolute", ...style }}>
      <path d={SPARK_D} fill={fill} />
    </svg>
  );
}
