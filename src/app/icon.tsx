import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #38e8c6, #7c8cff)",
          color: "#04110e",
          fontFamily: "Arial, sans-serif",
          fontSize: 15,
          fontWeight: 700,
        }}
      >
        PA
      </div>
    ),
    size,
  );
}
