import { ImageResponse } from "next/og";
import { getPost } from "@/utils/hashnode";
import { OG, OG_SIZE, OgHex, OgLogo, OgSparkle, loadOgFonts } from "@/utils/og";

export const alt = "Blog post";
export const size = OG_SIZE;
export const contentType = "image/png";

const COVER_WIDTH = 440;
const TEXT_WIDTH = OG_SIZE.width - COVER_WIDTH;

// The share card of an article: its title, and its cover when it has one.
export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ blogSlug: string }>;
}) {
  // If the feed is down, the card still renders with a generic title.
  const post = await getPost((await params).blogSlug).catch(() => null);
  const title = post?.title ?? "Notes on tools, dev and AI";
  const titleSize = title.length > 80 ? 46 : title.length > 50 ? 54 : 64;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: OG.sky,
          color: OG.ink,
          fontFamily: "Archivo",
        }}
      >
        <div
          style={{
            position: "relative",
            display: "flex",
            width: TEXT_WIDTH,
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 64px",
          }}
        >
          <OgLogo />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                alignSelf: "flex-start",
                padding: "8px 18px",
                borderRadius: 999,
                backgroundColor: OG.chip,
                color: OG.chipInk,
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              From the blog
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 18,
                fontSize: titleSize,
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: -1.5,
              }}
            >
              {title}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", width: 160, height: 6, borderRadius: 6, backgroundColor: OG.coral }} />
            <div style={{ display: "flex", marginTop: 18, fontSize: 26, fontWeight: 500, color: OG.body }}>
              {post ? `David Banitongwa, ${post.readTimeInMinutes} min read` : "David Banitongwa"}
            </div>
          </div>
        </div>

        {post?.coverImage ? (
          // next/image has no meaning here: this renders through satori.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.coverImage}
            alt=""
            width={COVER_WIDTH}
            height={size.height}
            style={{ width: COVER_WIDTH, height: size.height, objectFit: "cover" }}
          />
        ) : (
          <div style={{ position: "relative", display: "flex", width: COVER_WIDTH, height: size.height, backgroundColor: OG.coral, overflow: "hidden" }}>
            <OgHex size={360} stroke={OG.peach} style={{ right: -90, top: -70 }} />
            <OgHex size={240} fill="#F6B49F" style={{ left: 60, bottom: -120 }} />
            <OgSparkle size={40} fill={OG.white} style={{ left: 120, top: 150 }} />
          </div>
        )}
      </div>
    ),
    { ...size, fonts: await loadOgFonts() }
  );
}
