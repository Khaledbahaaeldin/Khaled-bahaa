import { ImageResponse } from "next/og";

export const alt = "Khaled Bahaaeldin — Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "#efede8",
          color: "#111111",
          padding: "64px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 4, textTransform: "uppercase", color: "#6a6963" }}>
          Software engineer · Production AI · Open source
        </div>
        <div style={{ display: "flex", fontSize: 150, fontWeight: 600, letterSpacing: -8, lineHeight: 0.95 }}>
          Khaled Bahaaeldin
        </div>
      </div>
    ),
    size,
  );
}
