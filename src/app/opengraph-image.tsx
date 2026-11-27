import { ImageResponse } from "next/og";

export const alt = "Pranav Anand - Software Engineer";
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
          background: "linear-gradient(135deg, #070a12 0%, #0f1a2e 60%, #10263a 100%)",
          color: "#e8ecf4",
          padding: "72px 78px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24 }}>
          <b>PA<span style={{ color: "#38e8c6" }}>.</span></b>
          <span>Chandigarh, India</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ color: "#38e8c6", fontSize: 24 }}>SOFTWARE ENGINEER · LLM & RAG · ML</div>
          <div style={{ fontSize: 78, fontWeight: 700 }}>Pranav Anand</div>
          <div style={{ fontSize: 34, maxWidth: 960, lineHeight: 1.35 }}>
            .NET & Spring Boot applications, LLM and RAG systems, and end-to-end machine learning pipelines.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
