// Image pipeline for the portfolio (owner: Anita). Re-runnable and idempotent.
//   cd /home/claude/portfolio/tools && node process-images.mjs
// Input : assets-raw/work/<app>/raw/ios/*.png  (payecards, payecards-business, wisperia)
//         assets-raw/work/benji/raw/<benji|benji-vendor|benji-rider|benji-crm>/*.png
//         assets-raw/gideon-headshot.png
// Output: site/public/work/<app>/<id>-{480,960}.{avif,webp}
//         site/public/work/manifest.json
//         site/public/images/gideon-{480,960}.{avif,webp}  (chest-up 4:5 crop)
// Encoding: AVIF q50, WebP q78, sRGB, all metadata stripped (sharp drops EXIF/ICC/XMP
// unless withMetadata() is called; pixels are converted to sRGB first).
import sharp from "sharp";
import { readdir, mkdir, writeFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const RAW = path.join(ROOT, "assets-raw");
const PUB = path.join(ROOT, "site", "public");
const OUT_WORK = path.join(PUB, "work");
const OUT_IMG = path.join(PUB, "images");
const WIDTHS = [480, 960];
const AVIF = { quality: 50, effort: 6, chromaSubsampling: "4:2:0" };
const WEBP = { quality: 78, effort: 6, smartSubsample: true };

// Contract rule 5: never process these, even if they reappear in assets-raw.
const EXCLUDE = [/01_onboarding_6/i, /auth_entry/i, /08_banking/i, /07_my_users/i, /payecards business dark/i];

const SOURCES = [
  { app: "payecards", dir: "work/payecards/raw/ios" },
  { app: "payecards-business", dir: "work/payecards-business/raw/ios" },
  { app: "wisperia", dir: "work/wisperia/raw/ios" },
  { app: "benji", dir: "work/benji/raw/benji" },
  { app: "benji-vendor", dir: "work/benji/raw/benji-vendor" },
  { app: "benji-rider", dir: "work/benji/raw/benji-rider" },
  { app: "benji-crm", dir: "work/benji/raw/benji-crm" },
];

const hex = (r, g, b) =>
  "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("").toUpperCase();

// Dominant = mean colour of a 16x16 area-averaged downscale (alpha flattened on white).
async function dominant(input) {
  const { data } = await sharp(input)
    .flatten({ background: "#ffffff" })
    .toColourspace("srgb")
    .resize(16, 16, { fit: "fill", kernel: "cubic" })
    .raw()
    .toBuffer({ resolveWithObject: true });
  let r = 0, g = 0, b = 0;
  const n = data.length / 3;
  for (let i = 0; i < data.length; i += 3) { r += data[i]; g += data[i + 1]; b += data[i + 2]; }
  return hex(r / n, g / n, b / n);
}

const FORCE = process.argv.includes("--force");
let SRC_MTIME = 0; // set per source before encode()
async function fresh(file) {
  try { return (await stat(file)).mtimeMs >= SRC_MTIME; } catch { return false; }
}

async function encode(pipeline, base, w) {
  // Skip if both outputs exist and are newer than the source (use --force to rebuild).
  if (!FORCE && (await fresh(`${base}-${w}.avif`)) && (await fresh(`${base}-${w}.webp`))) return;
  const resized = pipeline.clone().resize({ width: w, kernel: "lanczos3" }).toColourspace("srgb");
  await resized.clone().avif(AVIF).toFile(`${base}-${w}.avif`);
  await resized.clone().webp(WEBP).toFile(`${base}-${w}.webp`);
}

async function processScreens() {
  const manifest = {};
  const upscaled = [];
  for (const { app, dir } of SOURCES) {
    const abs = path.join(RAW, dir);
    const files = (await readdir(abs)).filter((f) => f.toLowerCase().endsWith(".png")).sort();
    await mkdir(path.join(OUT_WORK, app), { recursive: true });
    for (const f of files) {
      if (EXCLUDE.some((re) => re.test(f))) { console.warn(`skip (excluded): ${app}/${f}`); continue; }
      const id = f.replace(/\.png$/i, "");
      const src = path.join(abs, f);
      const meta = await sharp(src).metadata();
      SRC_MTIME = (await stat(src)).mtimeMs;
      const base = sharp(src).flatten({ background: "#ffffff" });
      for (const w of WIDTHS) await encode(base, path.join(OUT_WORK, app, id), w);
      if (meta.width < Math.max(...WIDTHS)) upscaled.push(`${app}/${id} (${meta.width}px)`);
      manifest[`${app}/${id}`] = {
        w: meta.width,
        h: meta.height,
        aspect: +(meta.height / meta.width).toFixed(4),
        dominant: await dominant(src),
        variants: WIDTHS,
      };
    }
  }
  return { manifest, upscaled };
}

// Headshot: 1199x1312 source, near-black studio backdrop. Chest-up 4:5 crop chosen by eye
// on a gridded preview: face centred at x~580, top of hair at y~70, jacket buttons at y~1200.
// 920x1150 from (120,0) keeps ~6% headroom and ends mid-chest, above the buttons.
// (The 960 variant is a 4% upscale of the 920px crop; not visible at 2x.)
const HEAD_CROP = { left: 120, top: 0, width: 920, height: 1150 };

// NB: sharp's .stats() ignores extract(), so materialise the region first.
async function regionStats(src, region) {
  const buf = await sharp(src).extract(region).png().toBuffer();
  return sharp(buf).stats();
}

async function headshot() {
  const src = path.join(RAW, "gideon-headshot.png");
  const meta = await sharp(src).metadata();
  const crop = HEAD_CROP;
  SRC_MTIME = Math.max((await stat(src)).mtimeMs, (await stat(fileURLToPath(import.meta.url))).mtimeMs);
  await mkdir(OUT_IMG, { recursive: true });
  const base = sharp(src).extract(crop);
  for (const w of WIDTHS) await encode(base, path.join(OUT_IMG, "gideon"), w);
  // Optional cut-out (made by cutout.py with rembg isnet-general-use). WebP keeps alpha.
  const cut = path.join(ROOT, "tools", "build", "gideon-cutout.png");
  try {
    await stat(cut);
    await sharp(cut).resize({ width: 960, kernel: "lanczos3" }).toColourspace("srgb")
      .webp({ quality: 82, alphaQuality: 90, effort: 6 })
      .toFile(path.join(OUT_IMG, "gideon-cutout-960.webp"));
  } catch { /* no cut-out built; skip */ }
  // Backdrop colour: mean of the two top corners (12% squares), where only backdrop shows.
  const s = Math.round(meta.width * 0.12);
  const corners = await Promise.all(
    [0, meta.width - s].map((x) => regionStats(src, { left: x, top: 0, width: s, height: s }))
  );
  const ch = [0, 1, 2].map((i) => corners.reduce((a, c) => a + c.channels[i].mean, 0) / corners.length);
  // Backdrop right behind the head (the brightest part of the vignette), for gradient matching.
  const mid = await regionStats(src, { left: 120, top: 180, width: 220, height: 220 });
  const chMid = [0, 1, 2].map((i) => mid.channels[i].mean);
  return { crop, backdrop: hex(...ch), backdropCenter: hex(...chMid) };
}

async function dirSize(dir) {
  let total = 0;
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    total += e.isDirectory() ? await dirSize(p) : (await stat(p)).size;
  }
  return total;
}

const { manifest, upscaled } = await processScreens();
const head = await headshot();
manifest["images/gideon"] = {
  w: head.crop.width, h: head.crop.height,
  aspect: +(head.crop.height / head.crop.width).toFixed(4),
  dominant: head.backdrop, backdrop: head.backdrop, backdropCenter: head.backdropCenter, variants: WIDTHS,
};
await writeFile(path.join(OUT_WORK, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");

const kb = (b) => (b / 1024).toFixed(0) + " KB";
console.log(`screens: ${Object.keys(manifest).length - 1}, headshot crop`, head.crop, "backdrop", head.backdrop);
if (upscaled.length) console.log("upscaled to 960 (source narrower):", upscaled.join(", "));
console.log("work/   ", kb(await dirSize(OUT_WORK)));
console.log("images/ ", kb(await dirSize(OUT_IMG)));
