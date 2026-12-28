import type { PostType } from "@/types/types";
import { getPosts } from "@/utils/hashnode";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Work from "@/components/home/Work";
import Journey from "@/components/home/Journey";
import Process from "@/components/home/Process";
import Tools from "@/components/home/Tools";
import Writing from "@/components/home/Writing";
import Faq from "@/components/home/Faq";
import JsonLd from "@/components/site/JsonLd";
import { homeJsonLd } from "@/utils/structuredData";

const LATEST_POSTS = 3;

export default async function Home() {
  let latestPosts: PostType[] = [];

  try {
    latestPosts = (await getPosts()).slice(0, LATEST_POSTS);
  } catch (err) {
    // The home page stays usable without the articles section.
    console.error("Error fetching blog posts:", err);
  }

  return (
    <>
      <Hero />
      <About />
      <Work />
      <Journey />
      <Process />
      <Tools />
      {latestPosts.length > 0 && <Writing posts={latestPosts} />}
      <Faq />
      <JsonLd data={homeJsonLd()} />
    </>
  );
}
