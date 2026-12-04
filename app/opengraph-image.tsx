import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { siteConfig } from "@/lib/site-config";

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const OAT = "#F5F2E9";
const AMBER = "#EDB34E";
const INK = "#302B25";
const INK_MUTED = "#6D685E";

// Satori can't read woff2 or variable fonts, so the card uses static TTFs: Instrument
// Sans SemiBold for the copy and Satoshi Bold for the wordmark (licenses in app/fonts).
export default async function OpenGraphImage() {
  const [instrumentSans, satoshiBold, symbol] = await Promise.all([
    readFile(join(process.cwd(), "app/fonts/InstrumentSans-SemiBold.ttf")),
    readFile(join(process.cwd(), "app/fonts/Satoshi-Bold.ttf")),
    readFile(join(process.cwd(), "public", siteConfig.brand.symbol)),
  ]);
  const symbolSrc = `data:image/png;base64,${symbol.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: OAT,
          color: INK,
          fontFamily: "Instrument Sans",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 56px 64px 72px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <img src={symbolSrc} alt="" width={50} height={49} />
            <div
              style={{
                display: "flex",
                fontFamily: "Satoshi",
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: 13,
              }}
            >
              YOJI LABS
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            <div style={{ display: "flex", fontSize: 62, lineHeight: 1.04, letterSpacing: -2.2 }}>
              Operations software for small businesses, built by the people you talk to.
            </div>
            <div style={{ display: "flex", fontSize: 26, color: INK_MUTED }}>yojilabs.com</div>
          </div>
        </div>
        <div
          style={{
            width: 400,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: "0 40px 64px",
            background: AMBER,
            fontSize: 36,
            lineHeight: 1.17,
            letterSpacing: -1.1,
          }}
        >
          <div style={{ display: "flex" }}>Ordering</div>
          <div style={{ display: "flex" }}>Scheduling</div>
          <div style={{ display: "flex" }}>Back-office tools</div>
          <div style={{ display: "flex" }}>Automation</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Instrument Sans", data: instrumentSans, weight: 600, style: "normal" },
        { name: "Satoshi", data: satoshiBold, weight: 700, style: "normal" },
      ],
    },
  );
}
