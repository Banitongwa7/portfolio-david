import { toJsonLdHtml } from "@/utils/structuredData";

// Facts about the page for search engines; nothing shows on screen.
export default function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdHtml(data) }} />;
}
