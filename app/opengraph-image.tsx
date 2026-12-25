import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Ubai Kamran — AI/ML Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

async function loadAlbertSans(weight: 700 | 800) {
  const response = await fetch(
    `https://cdn.jsdelivr.net/fontsource/fonts/albert-sans@latest/latin-${weight}-normal.ttf`
  );

  if (!response.ok) {
    return null;
  }

  return response.arrayBuffer();
}

export default async function OpenGraphImage() {
  const extraBold = await loadAlbertSans(800);
  const bold = await loadAlbertSans(700);

  const fonts = [
    extraBold
      ? {
          name: "Albert Sans",
          data: extraBold,
          weight: 800 as const,
          style: "normal" as const,
        }
      : null,
    bold
      ? {
          name: "Albert Sans",
          data: bold,
          weight: 700 as const,
          style: "normal" as const,
        }
      : null,
  ].filter((font): font is NonNullable<typeof font> => font !== null);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "88px 96px",
          backgroundColor: "#edf5ff",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage:
              "linear-gradient(to right, rgba(165, 195, 225, 0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(165, 195, 225, 0.28) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div
          style={{
            position: "absolute",
            right: -90,
            top: 70,
            width: 440,
            height: 440,
            borderRadius: 220,
            border: "1px solid rgba(165, 195, 225, 0.45)",
            display: "flex",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: 28,
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 6,
                backgroundColor: "#2540e8",
                marginRight: 14,
              }}
            />
            <div
              style={{
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: "0.28em",
                color: "#2540e8",
                fontFamily: "Albert Sans",
                textTransform: "uppercase",
              }}
            >
              PORTFOLIO // 2025–2026
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 92,
              fontWeight: 800,
              color: "#0a0f18",
              letterSpacing: "-0.045em",
              lineHeight: 0.95,
              fontFamily: "Albert Sans",
            }}
          >
            UBAI KAMRAN
          </div>

          <div
            style={{
              width: 148,
              height: 6,
              backgroundColor: "#2540e8",
              marginTop: 28,
              borderRadius: 999,
              display: "flex",
            }}
          />

          <div
            style={{
              display: "flex",
              marginTop: 36,
              fontSize: 30,
              fontWeight: 700,
              color: "#334155",
              lineHeight: 1.35,
              maxWidth: 920,
              fontFamily: "Albert Sans",
            }}
          >
            AI/ML Engineer — Building RAG pipelines & LLM applications
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts,
    }
  );
}
