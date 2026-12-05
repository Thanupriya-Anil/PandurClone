import { ImageResponse } from "next/og";
import { siteContent } from "@/data/content";

export const alt = `${siteContent.brand.name} — ${siteContent.brand.tagline}`;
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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#2B1B12",
          color: "#FBF5EC",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "9999px",
              backgroundColor: "#E9B44C",
              color: "#2B1B12",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 700,
            }}
          >
            P
          </div>
          <span
            style={{
              fontSize: "24px",
              letterSpacing: "4px",
              textTransform: "uppercase",
              color: "#E9B44C",
              fontFamily: "sans-serif",
              fontWeight: 700,
            }}
          >
            {siteContent.brand.location}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 700,
              lineHeight: 1.05,
              color: "#FBF5EC",
            }}
          >
            {siteContent.brand.name}
          </div>
          <div
            style={{
              fontSize: "38px",
              color: "#E9B44C",
              fontFamily: "sans-serif",
              fontWeight: 600,
            }}
          >
            {siteContent.brand.tagline}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {siteContent.flavours.map((flavour) => (
            <div
              key={flavour.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                backgroundColor: flavour.themeColor,
                color: "#2B1B12",
                padding: "10px 20px",
                borderRadius: "9999px",
                fontSize: "20px",
                fontFamily: "sans-serif",
                fontWeight: 700,
              }}
            >
              {flavour.name}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
