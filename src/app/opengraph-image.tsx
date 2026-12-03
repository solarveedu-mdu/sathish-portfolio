import { ImageResponse } from "next/og";
import { company, profile } from "@/data/portfolio";
import { isFilled } from "@/lib/content";

export const alt = "Mr. Sathish — Founder, Chairman & Managing Director, Solar Veedu";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const name = isFilled(profile.name) ? profile.displayName : company.name;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#06261E",
          color: "#FFFFFF",
          padding: "72px 80px",
          position: "relative",
        }}
      >
        {/* Rising sun */}
        <div
          style={{
            position: "absolute",
            right: -120,
            bottom: -300,
            width: 720,
            height: 720,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(212,175,106,0.55) 0%, rgba(212,175,106,0.12) 45%, rgba(6,38,30,0) 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 140,
            bottom: -110,
            width: 260,
            height: 260,
            borderRadius: 9999,
            background: "#D4AF6A",
          }}
        />
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 8, color: "#D4AF6A" }}>SOLAR VEEDU</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, lineHeight: 1, letterSpacing: -3, fontWeight: 600 }}>Leading the Future</div>
          <div style={{ fontSize: 84, lineHeight: 1.05, letterSpacing: -3, fontWeight: 600, color: "#D4AF6A" }}>
            of Clean Energy.
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 26, color: "#A9C2B8" }}>
          <span style={{ color: "#FFFFFF" }}>{name}</span>
          <span>
            {profile.designation}, {company.name} · {company.headquarters}
          </span>
        </div>
      </div>
    ),
    size,
  );
}
