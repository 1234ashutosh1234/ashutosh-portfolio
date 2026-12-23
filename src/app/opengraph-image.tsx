import { ImageResponse } from "next/og";

export const alt = "Ashutosh Raj | AI & Full-Stack Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const PROJECT_PILLS = ["DevFlow", "PharmaGuard / AIVOA", "DPI Governance AI", "CareerPilot AI"];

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
          position: "relative",
          overflow: "hidden",
          padding: "56px 68px",
          background: "linear-gradient(135deg, #070B14 0%, #0B1120 60%, #070B14 100%)",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        {/* Ambient indigo & cyan glow orbs */}
        <div
          style={{
            position: "absolute",
            top: "-140px",
            left: "-120px",
            width: "560px",
            height: "560px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgba(99, 102, 241, 0.28) 0%, rgba(99, 102, 241, 0.08) 45%, transparent 72%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-170px",
            right: "-110px",
            width: "600px",
            height: "600px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgba(6, 182, 212, 0.24) 0%, rgba(6, 182, 212, 0.07) 45%, transparent 72%)",
          }}
        />

        {/* Subtle frame border */}
        <div
          style={{
            position: "absolute",
            inset: "22px",
            borderRadius: "24px",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            display: "flex",
          }}
        />

        {/* Top Row: Monogram badge + domain in corner */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                background: "#070B14",
                border: "1.5px solid rgba(99, 102, 241, 0.65)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: 800,
                letterSpacing: "-0.5px",
                color: "#F8FAFC",
                boxShadow: "0 0 24px rgba(6, 182, 212, 0.22)",
              }}
            >
              AR
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "7px 16px",
                borderRadius: "9999px",
                border: "1px solid rgba(6, 182, 212, 0.3)",
                background: "rgba(6, 182, 212, 0.08)",
                fontSize: "15px",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#67E8F9",
              }}
            >
              Software Engineering Portfolio
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: "20px",
              fontWeight: 600,
              color: "#94A3B8",
              letterSpacing: "0.01em",
            }}
          >
            ashutoshvats.in
          </div>
        </div>

        {/* Center Hero Typography */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            position: "relative",
            marginTop: "12px",
          }}
        >
          <div
            style={{
              fontSize: "78px",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#F8FAFC",
              display: "flex",
            }}
          >
            Ashutosh Raj
          </div>

          <div
            style={{
              marginTop: "18px",
              fontSize: "30px",
              fontWeight: 600,
              lineHeight: 1.3,
              backgroundImage: "linear-gradient(90deg, #67E8F9 0%, #818CF8 55%, #C4B5FD 100%)",
              backgroundClip: "text",
              color: "transparent",
              display: "flex",
            }}
          >
            Associate Software Engineer • Python • FastAPI • AI &amp; Security
          </div>
        </div>

        {/* Bottom Row: Highlighted Project Pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              flexWrap: "wrap",
            }}
          >
            {PROJECT_PILLS.map((pill) => (
              <div
                key={pill}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "10px 20px",
                  borderRadius: "9999px",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(99, 102, 241, 0.35)",
                  color: "#E2E8F0",
                  fontSize: "18px",
                  fontWeight: 600,
                }}
              >
                {pill}
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              width: "120px",
              height: "4px",
              borderRadius: "9999px",
              background: "linear-gradient(90deg, #6366F1 0%, #06B6D4 100%)",
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
