import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/portfolio";

// The preview card shown when the portfolio link is shared (LinkedIn, WhatsApp, X, Slack…).
export const alt = `${site.name} | Frontend Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ACCENT = "#f97316";
const TECH = ["React", "Next.js", "TypeScript", "Tailwind CSS"];

/** Loads a Sora weight as TTF (the format the image renderer accepts). Falls back to the default font. */
async function loadSora(weight: number) {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Sora:wght@${weight}`)).text();
    const src = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    return src ? await (await fetch(src)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const [photo, regular, bold] = await Promise.all([
    readFile(join(process.cwd(), "public/assets/prof.me.jpg")),
    loadSora(400),
    loadSora(800),
  ]);
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const fonts = [
    regular && { name: "Sora", data: regular, weight: 400 as const, style: "normal" as const },
    bold && { name: "Sora", data: bold, weight: 800 as const, style: "normal" as const },
  ].filter((f) => !!f);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "64px 72px",
          gap: 56,
          background:
            "radial-gradient(circle at 15% 85%, rgba(249,115,22,0.22) 0%, transparent 45%), radial-gradient(circle at 90% 10%, rgba(251,146,60,0.16) 0%, transparent 40%), #0a1128",
          color: "#ffffff",
          fontFamily: "Sora",
        }}
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: "8px 18px",
              borderRadius: 999,
              border: `2px solid ${ACCENT}`,
              color: ACCENT,
              fontSize: 22,
              letterSpacing: 2,
            }}
          >
            PORTFOLIO
          </div>

          <div style={{ display: "flex", marginTop: 28, fontSize: 72, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            {site.name}
          </div>
          <div style={{ display: "flex", marginTop: 10, fontSize: 44, fontWeight: 800, color: ACCENT }}>
            Frontend Developer
          </div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 26, lineHeight: 1.45, color: "#a3adc2", maxWidth: 620 }}>
            I turn slow, underperforming websites and apps into fast, high-converting products.
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 36 }}>
            {TECH.map((t) => (
              <div
                key={t}
                style={{
                  display: "flex",
                  padding: "8px 18px",
                  borderRadius: 999,
                  background: "rgba(249,115,22,0.12)",
                  color: "#fb923c",
                  fontSize: 22,
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            padding: 6,
            borderRadius: 28,
            background: `linear-gradient(135deg, ${ACCENT}, #ea580c)`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photoSrc}
            alt=""
            width={330}
            height={440}
            style={{ objectFit: "cover", borderRadius: 22, transform: "scaleX(-1)" }}
          />
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
