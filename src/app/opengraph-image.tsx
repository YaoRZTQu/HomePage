import { ImageResponse } from "next/og";

export const alt = "Timeload Personal Homepage";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#f4f2ec",
          backgroundImage:
            "radial-gradient(circle at 82% 18%, rgba(31, 77, 69, 0.14), transparent 44%), radial-gradient(circle at 18% 85%, rgba(216, 200, 168, 0.28), transparent 48%)",
          padding: "72px 84px",
          color: "#151513",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                backgroundColor: "#1f4d45",
                color: "#f4f2ec",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                fontWeight: 700,
              }}
            >
              T
            </div>
            <span style={{ fontSize: "28px", fontWeight: 600, letterSpacing: "-0.01em" }}>
              Timeload
            </span>
          </div>
          <div
            style={{
              display: "flex",
              padding: "8px 18px",
              borderRadius: "999px",
              border: "1px solid #ded8cc",
              backgroundColor: "rgba(251, 250, 246, 0.85)",
              fontSize: "20px",
              color: "#1f4d45",
              fontWeight: 500,
            }}
          >
            timeload.top
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "74px",
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: "#151513",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Build quietly.</span>
            <span>Think clearly.</span>
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#6d6a62",
              lineHeight: 1.4,
            }}
          >
            Personal Homepage · Projects · Engineering Notes
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #ded8cc",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#6d6a62",
          }}
        >
          <span>Systems · Interfaces · AI Tooling</span>
          <span>github.com/YaoRZTQu</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
