import { ImageResponse } from "next/og"

export const alt =
  "DankoDev — custom web applications, mobile apps, and business websites"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

/**
 * The social card is generated from the same palette as the site, so a shared
 * link and the page it opens read as the same object.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#14120F",
          backgroundImage:
            "radial-gradient(circle at 88% 0%, #3A2317 0%, #14120F 55%)",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, fontWeight: 600 }}>
          <span style={{ color: "#F4F0EB" }}>Danko</span>
          <span style={{ color: "#E27A4B" }}>Dev</span>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 74,
            lineHeight: 1.05,
            letterSpacing: "-0.035em",
            color: "#F4F0EB",
            maxWidth: 940,
          }}
        >
          I build the software your business runs on.
        </div>

        <div
          style={{
            display: "flex",
            gap: 20,
            fontSize: 24,
            color: "#837A72",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          <span>Web apps</span>
          <span style={{ color: "#463E38" }}>/</span>
          <span>Mobile apps</span>
          <span style={{ color: "#463E38" }}>/</span>
          <span>Business websites</span>
          <span style={{ color: "#463E38" }}>/</span>
          <span>Finger Lakes, NY</span>
        </div>
      </div>
    ),
    size
  )
}
