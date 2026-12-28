import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Software Projects | David Banitongwa",
  description:
    "Projects by David Banitongwa: business apps on Microsoft Power Platform, web and mobile products, and AI experiments. Filter by practice or technology.",
};

export default function ProjectLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {children}
    </>
  );
}
