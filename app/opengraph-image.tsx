import { ImageResponse } from "next/og";

export const alt = "NeaEras — We build digital experiences";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The picture that shows when someone shares the site.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#000",
          color: "#fff",
          padding: 56,
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>NeaEras</div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 132,
            fontWeight: 700,
            lineHeight: 0.92,
            letterSpacing: -6,
            textTransform: "uppercase",
          }}
        >
          <span>We build</span>
          <span>digital</span>
          <span>experiences</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 26 }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: "#FF5A36", marginRight: 14 }} />
          Independent digital studio · Helsinki
        </div>
      </div>
    ),
    size
  );
}
