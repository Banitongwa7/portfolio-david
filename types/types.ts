import { JSX } from "react";

export type PostType = {
  slug: string;
  title: string;
  brief: string;
  coverImage: string | null;
  tags: string[];
  author: string;
  publishedAt: string;
  readTimeInMinutes: number;
  html: string;
};

export type ToolType = {
  id: string;
  name: string;
  description: string;
  icon: JSX.Element;
  slug: string;
  // What search engines and share cards show; the page itself shows the name
  // and the shorter description above.
  seo: { title: string; description: string };
  developer: string;
  publishedAt: string;
  coverImage: string;
}
