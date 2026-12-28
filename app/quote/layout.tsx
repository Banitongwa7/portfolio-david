import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quote of the Day | David Banitongwa",
  description:
    "365 quotes, one for each day of the year. Read today's quote, copy it, or share it on X.",
};

export default function QuoteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {children}
    </>
  );
}
