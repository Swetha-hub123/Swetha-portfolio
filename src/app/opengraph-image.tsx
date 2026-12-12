import { ImageResponse } from "next/og";

export const alt = "Swetha — Software Engineer & Backend Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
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
          background:
            "radial-gradient(circle at 85% 10%, rgba(240,16,2,0.35), transparent 45%), #030303",
          color: "#f5f5f4",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28, color: "#8a8a8a" }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#34d399" }} />
          Open to Software Engineering Opportunities
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 44, color: "#8a8a8a" }}>Hi, I&apos;m Swetha —</div>
          <div style={{ display: "flex", fontSize: 128, fontWeight: 800, letterSpacing: -5, lineHeight: 1 }}>
            Software Engineer<span style={{ color: "#F01002" }}>.</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 24, fontSize: 28, color: "#8a8a8a" }}>
          <span>Backend Developer</span>
          <span style={{ color: "#F01002" }}>/</span>
          <span>Full Stack Developer</span>
          <span style={{ color: "#F01002" }}>/</span>
          <span>REST APIs · Microservices</span>
        </div>
      </div>
    ),
    size,
  );
}
