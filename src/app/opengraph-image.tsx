import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Offside Friends — Elevated essentials for off the pitch";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const VOLT = "#c6f432";

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0d0d0d",
        fontFamily: "system-ui, -apple-system, sans-serif",
        color: "#fafafa",
        padding: "72px",
      }}
    >
      {/* Top row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          fontSize: "22px",
          letterSpacing: "0.32em",
          textTransform: "uppercase",
          color: "#a3a3a3",
        }}
      >
        <span style={{ width: "14px", height: "14px", background: VOLT }} />
        Elevated essentials · SS26
      </div>

      {/* Wordmark */}
      <div
        style={{ display: "flex", flexDirection: "column", lineHeight: 0.88 }}
      >
        <span
          style={{
            fontSize: "168px",
            fontWeight: 800,
            letterSpacing: "-0.05em",
            textTransform: "uppercase",
          }}
        >
          Offside
        </span>
        <span
          style={{
            display: "flex",
            fontSize: "168px",
            fontWeight: 800,
            letterSpacing: "-0.05em",
            textTransform: "uppercase",
          }}
        >
          Friends<span style={{ color: VOLT }}>.</span>
        </span>
      </div>

      {/* Bottom row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          fontSize: "24px",
          color: "#d4d4d4",
        }}
      >
        <span style={{ maxWidth: "640px" }}>
          Minimal apparel with a quiet nod to football culture.
        </span>
        <span
          style={{
            fontSize: "18px",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#737373",
          }}
        >
          Est. 2026
        </span>
      </div>
    </div>,
    {
      ...size,
    },
  );
}
