import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_ROLE, SITE_URL } from "@/utils/site";
import { OG, OG_SIZE, OgHex, OgLogo, OgSkyLines, OgSparkle, loadOgFonts } from "@/utils/og";

export const alt = `${SITE_NAME} — ${SITE_ROLE}`;
export const size = OG_SIZE;
export const contentType = "image/png";

// The share card of the home page: the hero, condensed.
export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      // Satori offsets absolute children by the parent's padding, so the
      // decorations sit on the unpadded root and the text on an inner layer.
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: OG.sky,
          color: OG.ink,
          fontFamily: "Archivo",
        }}
      >
        <OgSkyLines width={size.width} />
        <OgHex size={300} fill={OG.coral} style={{ right: 120, top: 170 }} />
        <OgHex size={300} stroke={OG.ink} style={{ right: 80, top: 200 }} />
        <OgSparkle size={54} fill={OG.azure} style={{ right: 420, top: 150 }} />
        <div style={{ position: "absolute", right: 110, top: 500, width: 16, height: 16, borderRadius: 16, backgroundColor: OG.indigo }} />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            padding: "56px 72px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <OgLogo />
            <div style={{ display: "flex", fontSize: 24, fontWeight: 500, color: OG.body }}>
              {SITE_URL.replace("https://", "")}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 34, fontWeight: 500 }}>
              <span style={{ marginRight: 10 }}>Say hello to</span>
              <span style={{ fontWeight: 800, color: OG.coralText }}>David Banitongwa</span>
            </div>
            <div style={{ display: "flex", marginTop: 14, fontSize: 128, fontWeight: 800, lineHeight: 0.95, letterSpacing: -5 }}>
              Software
            </div>
            <div style={{ display: "flex", fontSize: 128, fontWeight: 800, lineHeight: 0.95, letterSpacing: -5 }}>
              Engineer
            </div>
          </div>

          <div style={{ display: "flex", fontSize: 28, fontWeight: 500, color: OG.body }}>
            Microsoft Power Platform developer in Kinshasa, DR Congo
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: await loadOgFonts() }
  );
}
