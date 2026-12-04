"use client";

import Link from "next/link";
import StatusHero from "@/components/quote/StatusHero";

// Shown inside the site's layout when a page fails to render, for example
// when the blog feed is unreachable. Same look as the 404 page.
export default function PageError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <StatusHero
      code="Oops"
      title="This page could not load"
      text="Something went wrong on my side, often a service the page depends on. Try again in a moment."
    >
      <button type="button" className="btn btn-ink" onClick={reset}>
        Try again
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M23 4v6h-6" />
          <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
        </svg>
      </button>
      <Link href="/" className="btn btn-outline">
        Back to home
      </Link>
    </StatusHero>
  );
}
