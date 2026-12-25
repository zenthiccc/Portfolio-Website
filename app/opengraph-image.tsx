import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/lib/data";

export const alt = `${profile.name} — ${profile.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const jetbrainsMono = await readFile(
  join(process.cwd(), "assets/JetBrainsMono-Regular.ttf"),
);
const vt323 = await readFile(join(process.cwd(), "assets/VT323-Regular.ttf"));

// ImageResponse cannot read CSS variables; keep in step with app/globals.css.
const colors = {
  background: "#000000",
  surface: "#0a0a0a",
  border: "#1f2937",
  foreground: "#ededed",
  muted: "#9ca3af",
  accent: "#33ff33",
  dots: ["#ff5f57", "#febc2e", "#28c840"],
};

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          padding: "56px",
          background: colors.background,
          fontFamily: "JetBrains Mono",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            border: `2px solid ${colors.border}`,
            borderRadius: "20px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: "76px",
              background: colors.surface,
              borderBottom: `2px solid ${colors.border}`,
              color: colors.muted,
              fontSize: "26px",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: "30px",
                top: "25px",
                display: "flex",
                gap: "14px",
              }}
            >
              {colors.dots.map((dot) => (
                <div
                  key={dot}
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "12px",
                    background: dot,
                  }}
                />
              ))}
            </div>
            ~/about
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              flex: 1,
              padding: "0 64px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              <span
                style={{
                  fontFamily: "VT323",
                  fontSize: "128px",
                  lineHeight: 1,
                  color: colors.foreground,
                }}
              >
                {profile.name}
              </span>
              <div
                style={{
                  width: "45px",
                  height: "78px",
                  marginLeft: "20px",
                  background: colors.accent,
                }}
              />
            </div>
            <span
              style={{
                fontSize: "38px",
                color: colors.muted,
                marginTop: "24px",
              }}
            >
              {profile.tagline}
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "JetBrains Mono",
          data: jetbrainsMono,
          weight: 400,
          style: "normal",
        },
        { name: "VT323", data: vt323, weight: 400, style: "normal" },
      ],
    },
  );
}
