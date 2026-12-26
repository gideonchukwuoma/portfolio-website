import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { profile } from "@/lib/content";

// Built at build time (static). Light surface + the cut-out headshot (light contexts only, SPEC §7).
export const alt = "Gideon Chukwuoma — Senior Mobile Engineer (Flutter)";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const nm = (...p: string[]) => fs.readFileSync(path.join(process.cwd(), "node_modules", ...p));

export default async function OpengraphImage() {
  const geist = nm("geist", "dist", "fonts", "geist-sans", "Geist-SemiBold.ttf");
  const mono = nm("geist", "dist", "fonts", "geist-mono", "GeistMono-Medium.ttf");
  const serif = nm("@fontsource", "instrument-serif", "files", "instrument-serif-latin-400-italic.woff");
  // Satori can't decode WebP: convert the cut-out to PNG in memory.
  const { data: portrait, info } = await sharp(path.join(process.cwd(), "public", "images", "gideon-cutout-960.webp"))
    .resize(480, 600)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  for (let y = 0; y < info.height; y++) {
    const progress = Math.max(0, (y / (info.height - 1) - 0.59) / 0.41);
    const visibility = 1 - progress * progress * (3 - 2 * progress);
    for (let x = 0; x < info.width; x++) {
      const alpha = (y * info.width + x) * 4 + 3;
      portrait[alpha] = (portrait[alpha] ?? 0) * visibility;
    }
  }
  const cutout = await sharp(portrait, { raw: info }).png().toBuffer();
  const photo = `data:image/png;base64,${cutout.toString("base64")}`;
  const { before, emphasis, after } = profile.headline;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#F4F5F7",
          backgroundImage: "radial-gradient(60% 70% at 80% 40%, rgba(0,96,209,0.12), transparent 70%)",
          fontFamily: "Geist",
          color: "#1D1D1F",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 0 0 72px", width: 780 }}>
          <div style={{ fontFamily: "Geist Mono", fontSize: 22, letterSpacing: 1, color: "#6B6B70", textTransform: "uppercase" }}>
            {profile.name}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 76, lineHeight: 1.02, letterSpacing: -2.5, marginTop: 24, columnGap: 18 }}>
            {/* Satori lays out each span as a flex item: one item per word keeps spacing even. */}
            {before.trim().split(/\s+/).map((w, i) => (
              <span key={i}>{w}</span>
            ))}
            <span style={{ fontFamily: "Instrument Serif", fontStyle: "italic", fontWeight: 400, letterSpacing: -0.5 }}>
              {emphasis}
              <span style={{ fontFamily: "Geist", fontStyle: "normal", letterSpacing: -2.5 }}>{after}</span>
            </span>
          </div>
          <div style={{ fontSize: 26, color: "#575860", marginTop: 28, lineHeight: 1.35 }}>Senior Mobile Engineer (Flutter) · Android · iOS · Open source</div>
          <div style={{ fontFamily: "Geist Mono", fontSize: 23, color: "#0053B8", marginTop: 24 }}>gideonchukwuoma.com</div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", flex: 1 }}>
          { }
          <img src={photo} width={420} height={525} alt="" style={{ marginBottom: 0 }} />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: geist, weight: 600, style: "normal" },
        { name: "Geist Mono", data: mono, weight: 500, style: "normal" },
        { name: "Instrument Serif", data: serif, weight: 400, style: "italic" },
      ],
    }
  );
}
