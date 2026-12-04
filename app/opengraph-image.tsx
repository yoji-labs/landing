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

// Satori can't read woff2 or variable fonts, so the card uses the static
// Instrument Sans SemiBold TTF (SIL Open Font License, see app/fonts).
export default async function OpenGraphImage() {
  const instrumentSans = await readFile(
    join(process.cwd(), "app/fonts/InstrumentSans-SemiBold.ttf"),
  );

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
          <div style={{ display: "flex", fontSize: 34, letterSpacing: -0.7 }}>{siteConfig.name}</div>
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
      fonts: [{ name: "Instrument Sans", data: instrumentSans, weight: 600, style: "normal" }],
    },
  );
}
