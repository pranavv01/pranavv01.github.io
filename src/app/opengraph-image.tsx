import { ImageResponse } from "next/og";

export const alt = "Pranav Anand - AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f4f5f1",
          color: "#151814",
          padding: "72px 78px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24 }}>
          <b>PA<span style={{ color: "#dc572e" }}>.</span></b>
          <span>Chandigarh, India</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ color: "#176554", fontSize: 24 }}>AI ENGINEER</div>
          <div style={{ fontSize: 78, fontWeight: 700 }}>Pranav Anand</div>
          <div style={{ fontSize: 34, maxWidth: 960, lineHeight: 1.35 }}>
            Applied machine learning, RAG systems, and intelligent energy analytics.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
