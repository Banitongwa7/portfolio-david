import type { ReactNode } from "react";
import type { ToolCategory } from "@/data/toolCategories";

// Line icons drawn for the light design, keyed by tool slug. A tool missing
// here falls back to the icon declared in data/AllTools.
const PATHS: Record<string, ReactNode> = {
  "/tools/color-generator": (
    <>
      <circle cx="13.5" cy="6.5" r="1.3" />
      <circle cx="17.5" cy="10.5" r="1.3" />
      <circle cx="8.5" cy="7.5" r="1.3" />
      <circle cx="6.5" cy="12.5" r="1.3" />
      <path d="M12 2a10 10 0 0 0 0 20c1 0 1.6-.8 1.6-1.6 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16a6 6 0 0 0 6-6c0-4.9-4.5-8.6-10-8.6z" />
    </>
  ),
  "/tools/lofi-space": (
    <>
      <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z" />
      <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
    </>
  ),
  "/tools/qr-code-generator": (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 14h3v3" />
      <path d="M21 14v7h-7v-3" />
    </>
  ),
  "/tools/sticky-notes": (
    <>
      <path d="M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5z" />
      <path d="M15 3v6h6" />
    </>
  ),
  "/tools/image-compressor": (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="M21 15l-5-5L5 21" />
    </>
  ),
  "/tools/text-analyzer": (
    <>
      <path d="M4 6h16" />
      <path d="M4 10h16" />
      <path d="M4 14h16" />
      <path d="M4 18h10" />
    </>
  ),
  "/tools/password-generator": (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  "/tools/text-to-speech": (
    <>
      <path d="M2 10v3" />
      <path d="M6 6v11" />
      <path d="M10 3v18" />
      <path d="M14 8v7" />
      <path d="M18 5v13" />
      <path d="M22 10v3" />
    </>
  ),
  "/tools/speech-to-text": (
    <>
      <rect x="9" y="2" width="6" height="12" rx="3" />
      <path d="M5 10a7 7 0 0 0 14 0" />
      <path d="M12 17v4" />
      <path d="M8 21h8" />
    </>
  ),
  "/tools/webRTC-data-transfert": (
    <>
      <circle cx="12" cy="12" r="3" />
      <circle cx="4.5" cy="5" r="2" />
      <circle cx="19.5" cy="5" r="2" />
      <circle cx="12" cy="21" r="1.8" />
      <path d="M6 6.5l3.8 3.6" />
      <path d="M18 6.5l-3.8 3.6" />
      <path d="M12 15v4.2" />
    </>
  ),
  "/tools/live-poll": (
    <>
      <path d="M18 20V10" />
      <path d="M12 20V4" />
      <path d="M6 20v-6" />
    </>
  ),
};

// Each family of tools has its own tile color.
export const TILE_BG: Record<ToolCategory, string> = {
  create: "var(--peach-tile)",
  words: "var(--sky)",
  share: "var(--lilac)",
  focus: "var(--sun)",
};

export function ToolIcon({ slug, fallback, size = 24 }: { slug: string; fallback?: ReactNode; size?: number }) {
  const paths = PATHS[slug];
  if (!paths) {
    return (
      <span aria-hidden="true" style={{ display: "inline-flex", fontSize: size, color: "var(--ink)" }}>
        {fallback}
      </span>
    );
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--ink)"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths}
    </svg>
  );
}
