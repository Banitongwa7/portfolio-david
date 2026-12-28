import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact David Banitongwa | Start a Project",
  description:
    "Have a Power Platform, web or AI project in mind? Write to David Banitongwa, software engineer in Kinshasa (UTC+1), open to remote work.",
};


export default function ContactLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {children}
    </>
  );
}
