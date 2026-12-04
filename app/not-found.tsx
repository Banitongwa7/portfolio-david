import Link from "next/link";
import { Arrow } from "@/components/site/shapes";
import StatusHero from "@/components/quote/StatusHero";

export default function NotFound() {
  return (
    <StatusHero
      code="404"
      title="Page not found"
      text="Sorry, the page you're looking for doesn't exist or has been moved."
    >
      <Link href="/" className="btn btn-ink">
        Back to home
        <Arrow />
      </Link>
      <Link href="/blog" className="btn btn-outline">
        Read the blog
      </Link>
    </StatusHero>
  );
}
