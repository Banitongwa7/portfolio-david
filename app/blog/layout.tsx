import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog on Dev Tools, AI and Power Platform | David Banitongwa",
  description:
    "Articles in French and English by David Banitongwa about developer tools, open source, AI and the Microsoft ecosystem, from Power BI to Copilot Studio.",
};

export default function BlogLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
