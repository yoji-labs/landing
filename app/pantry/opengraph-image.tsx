import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Drop Your Pantry — Order what you'll actually sell";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function PantryOpenGraphImage() {
  const satoshiBold = await readFile(join(process.cwd(), "app/fonts/Satoshi-Bold.ttf"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#22160D",
          color: "#F6ECD7",
          fontFamily: "Satoshi",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: "#D35F39", display: "flex" }} />
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>Drop Your Pantry</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1, letterSpacing: -3, maxWidth: 980 }}>
            Order what you’ll actually sell.
          </div>
          <div style={{ fontSize: 30, color: "#C9B8A0" }}>
            Demand forecasts, par levels, and supplier orders for independent restaurants.
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Satoshi", data: satoshiBold, weight: 700, style: "normal" }] },
  );
}
