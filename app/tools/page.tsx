import type { Metadata } from "next";
import Link from "next/link";
import AllTools from "@/data/AllTools";
import PageHead from "@/components/site/PageHead";
import EndCta from "@/components/site/EndCta";
import { Arrow } from "@/components/site/shapes";
import ToolsExplorer from "@/components/tools/ToolsExplorer";
import { toToolItem } from "@/components/tools/ToolCard";

export const metadata: Metadata = {
  title: "Free Online Tools: QR Codes, Image Compressor and More",
  description:
    "Free tools that work right in your browser: QR code generator, image compressor, password generator, text to speech, live polls and more.",
};

export default function Tools() {
  const tools = [...AllTools].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).map(toToolItem);

  return (
    <>
      <PageHead
        title="Free tools for everyday work"
        text={`${tools.length} small browser tools I built to support you on your professional journey. Free to use, right in your browser.`}
      />
      <ToolsExplorer tools={tools} />
      <EndCta title="Have an idea for a tool?" text="Tell me what would save you time. Good ideas end up here.">
        <Link className="btn btn-ink" href="/contact">
          Send a message
          <Arrow />
        </Link>
      </EndCta>
    </>
  );
}
