// Rasterises app/icon.svg into the PNG fallbacks. Run: node scripts/make-icon-png.mjs
import sharp from "sharp";
import fs from "node:fs";
const svg = fs.readFileSync("app/icon.svg");
const out = [
  ["app/apple-icon.png", 180],
  ["public/icons/icon-192.png", 192],
  ["public/icons/icon-512.png", 512],
];
for (const [file, size] of out) {
  await sharp(svg, { density: Math.ceil((72 * size) / 64) }).resize(size, size).png().toFile(file);
  console.log(file);
}
// Maskable: the monogram with safe-zone padding on a full-bleed accent square.
const inner = await sharp(svg, { density: 600 }).resize(410, 410).png().toBuffer();
await sharp({ create: { width: 512, height: 512, channels: 4, background: "#0060D1" } })
  .composite([{ input: inner, gravity: "center" }])
  .png()
  .toFile("public/icons/icon-maskable-512.png");
console.log("public/icons/icon-maskable-512.png");
