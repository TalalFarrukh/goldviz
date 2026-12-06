import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Goldviz Travels & Tours — Umrah, Honeymoon & Holiday Packages";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Site-wide social share card. When the Flow background (O1) arrives,
// it can be layered in here as a backgroundImage.
export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "0 80px",
          background:
            "radial-gradient(circle at 78% 30%, rgba(201,162,39,0.28), transparent 45%), linear-gradient(135deg, #0d1120 0%, #1a1a2e 55%, #0d2016 100%)",
          color: "white",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div
            style={{
              fontSize: 22,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#c9a227",
              marginBottom: 24,
            }}
          >
            Goldviz Travels &amp; Tours
          </div>
          <div style={{ fontSize: 64, lineHeight: 1.05, fontWeight: 700 }}>
            Umrah · Honeymoon
          </div>
          <div style={{ fontSize: 64, lineHeight: 1.05, fontWeight: 700, color: "#e8c84a" }}>
            Holidays · Visa Advice
          </div>
          <div style={{ fontSize: 28, marginTop: 32, color: "rgba(255,255,255,0.7)" }}>
            Where Comfort Meets True Care.
          </div>
          <div style={{ fontSize: 20, marginTop: 40, color: "rgba(255,255,255,0.5)" }}>
            TAAP Registered · LCCI Affiliated · Authorized FlyJinnah Agent
          </div>
        </div>
        <img src={logoSrc} width={340} height={340} alt="" />
      </div>
    ),
    size
  );
}
