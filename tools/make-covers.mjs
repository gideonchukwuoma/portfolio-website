// Run after installing the site dependencies: node tools/make-covers.mjs <output directory>
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const root = fileURLToPath(new URL("..", import.meta.url));
const require = createRequire(path.join(root, "site/package.json"));
const { createElement: h } = require("react");
const { ImageResponse } = await import(require.resolve("next/dist/compiled/@vercel/og/index.node.js"));
const sharp = require("sharp");
const output = process.argv[2];
if (!output) throw new Error("Provide an output directory.");

const formats = [
  ["linkedin-cover-3168x792.png", 3168, 792],
  ["facebook-cover-1640x624.png", 1640, 624],
  ["x-header-1500x500.png", 1500, 500],
  ["youtube-banner-2560x1440.png", 2560, 1440],
  ["generic-cover-1920x480-dark.png", 1920, 480],
];
const fontPath = (...parts) => path.join(root, "site/node_modules", ...parts);
const [sans, mono, portrait] = await Promise.all([
  fs.readFile(fontPath("geist/dist/fonts/geist-sans/Geist-SemiBold.ttf")),
  fs.readFile(fontPath("geist/dist/fonts/geist-mono/GeistMono-Medium.ttf")),
  sharp(path.join(root, "site/public/images/gideon-cutout-960.webp")).resize(510).ensureAlpha().raw().toBuffer({ resolveWithObject: true }),
]);
for (let y = 0; y < portrait.info.height; y++) {
  const progress = Math.max(0, (y / (portrait.info.height - 1) - 0.59) / 0.41);
  const visibility = 1 - progress * progress * (3 - 2 * progress);
  for (let x = 0; x < portrait.info.width; x++) {
    const alpha = (y * portrait.info.width + x) * 4 + 3;
    portrait.data[alpha] *= visibility;
  }
}
const photo = await sharp(portrait.data, { raw: portrait.info }).png().toBuffer();
const photoUrl = `data:image/png;base64,${photo.toString("base64")}`;
const block = (style, ...children) => h("div", { style: { display: "flex", ...style } }, ...children);

await fs.mkdir(output, { recursive: true });
for (const [name, width, height] of formats) {
  const youtube = name.startsWith("youtube");
  const coreWidth = youtube ? 1420 : width * 0.86;
  const side = (width - coreWidth) / 2 + (name.startsWith("linkedin") ? width * 0.085 : 0);
  const scale = Math.min(height / (youtube ? 1500 : 590), coreWidth / 1380);
  const typeSize = Math.round(70 * scale);
  const photoHeight = Math.round((youtube ? 455 : 540) * scale);
  const design = block(
    {
      width: "100%", height: "100%", alignItems: "center", position: "relative",
      backgroundColor: "#101117",
      backgroundImage: "radial-gradient(ellipse at 77% 65%, #223966, transparent 57%), linear-gradient(140deg, #0E1018, #171F33)",
      color: "#F5F7FD", fontFamily: "Geist",
    },
    block(
      { marginLeft: side, flexDirection: "column", maxWidth: coreWidth * 0.65 },
      block({ fontFamily: "Geist Mono", color: "#A9C6F8", letterSpacing: 2, fontSize: 23 * scale }, "GIDEON CHUKWUOMA"),
      block({ fontSize: typeSize, lineHeight: 1.07, letterSpacing: -2 * scale, marginTop: 17 * scale }, "Senior Mobile Engineer (Flutter)"),
      block({ color: "#C7D3E8", fontSize: 26 * scale, marginTop: 18 * scale }, "Android · iOS · Open source"),
      block({ color: "#A9C6F8", fontFamily: "Geist Mono", fontSize: 24 * scale, marginTop: 31 * scale }, "gideonchukwuoma.com"),
    ),
    h("img", {
      src: photoUrl, alt: "",
      width: Math.round(photoHeight * 0.8),
      height: photoHeight,
      style: { position: "absolute", right: side, bottom: youtube ? (height - photoHeight) / 2 : 0 },
    }),
  );
  const image = new ImageResponse(design, {
    width, height,
    fonts: [
      { name: "Geist", data: sans, weight: 600 },
      { name: "Geist Mono", data: mono, weight: 500 },
    ],
  });
  await fs.writeFile(path.join(output, name), Buffer.from(await image.arrayBuffer()));
  console.log(name);
}
