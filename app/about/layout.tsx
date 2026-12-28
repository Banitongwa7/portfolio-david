import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About David Banitongwa, Software Engineer in Kinshasa",
  description:
    "Software engineer based in Kinshasa, DR Congo. My experience since 2020 with teams in DR Congo, Tunisia and France, and the technologies I work with.",
};

export default function AboutLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {children}
    </>
  );
}
