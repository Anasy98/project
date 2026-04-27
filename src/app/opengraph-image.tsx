import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Kinza Danmark — Eksklusiv sodavand til virksomheder";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background:
          "radial-gradient(circle at 30% 20%, #c81e2a 0%, transparent 50%), radial-gradient(circle at 70% 80%, #f5d142 0%, transparent 55%), #1a0a0a",
        fontFamily: "system-ui, -apple-system, sans-serif",
        color: "#faf2e6",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "24px",
          marginBottom: "40px",
        }}
      >
        <span
          style={{
            width: "60px",
            height: "60px",
            borderRadius: "30px",
            background: "#c81e2a",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              width: "20px",
              height: "20px",
              borderRadius: "10px",
              background: "#faf2e6",
            }}
          />
        </span>
        <span
          style={{
            fontSize: "180px",
            fontWeight: 800,
            letterSpacing: "-0.05em",
            lineHeight: 1,
          }}
        >
          KINZA
        </span>
      </div>
      <div
        style={{
          fontSize: "32px",
          fontWeight: 500,
          opacity: 0.85,
          letterSpacing: "0.02em",
        }}
      >
        Eksklusiv sodavand · 8 smage · 250 ml
      </div>
      <div
        style={{
          fontSize: "20px",
          fontWeight: 500,
          opacity: 0.6,
          marginTop: "20px",
          letterSpacing: "0.4em",
          textTransform: "uppercase",
        }}
      >
        Kinza Danmark
      </div>
    </div>,
    {
      ...size,
    },
  );
}
