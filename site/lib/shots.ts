import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { Shot } from "./content";

/** Shape of public/work/manifest.json (owner: Anita, CONTRACT "Image contract"). */
export type ManifestEntry = { w: number; h: number; aspect: number; dominant: string; variants: number[] };
type Manifest = Record<string, ManifestEntry>;

const PUBLIC = path.join(process.cwd(), "public");
let cache: Manifest | null = null;

function manifest(): Manifest {
  if (cache) return cache;
  try {
    cache = JSON.parse(fs.readFileSync(path.join(PUBLIC, "work", "manifest.json"), "utf8")) as Manifest;
  } catch {
    cache = {};
  }
  return cache;
}

export type ResolvedImage = {
  key: string;
  /** Present only when the processed files exist. */
  avif?: string;
  webp?: string;
  fallback?: string;
  width: number;
  height: number;
  aspect: number;
  dominant: string;
};

const DEFAULT_W = 1320;
const DEFAULT_H = 2868; // iPhone 17 Pro Max captures

/** Resolves an image key like "payecards/02_home" to srcsets, falling back gracefully when files are missing. */
export function resolveImage(key: string): ResolvedImage {
  const entry = manifest()[key];
  const variants = entry?.variants?.length ? entry.variants : [480, 960];
  const exists = (w: number, ext: string) => fs.existsSync(path.join(PUBLIC, "work", `${key}-${w}.${ext}`));
  const have = variants.filter((w) => exists(w, "webp"));
  const width = entry?.w ?? DEFAULT_W;
  const height = entry?.h ?? DEFAULT_H;
  const base: ResolvedImage = {
    key,
    width,
    height,
    aspect: entry?.aspect ?? height / width,
    dominant: entry?.dominant ?? "var(--color-surface-raised)",
  };
  if (!have.length) return base;
  const set = (ext: string) =>
    have
      .filter((w) => ext === "webp" || exists(w, ext))
      .map((w) => `/work/${key}-${w}.${ext} ${w}w`)
      .join(", ");
  const avif = set("avif");
  return {
    ...base,
    avif: avif || undefined,
    webp: set("webp"),
    fallback: `/work/${key}-${have[have.length - 1]}.webp`,
  };
}

export const shotKey = (s: Pick<Shot, "app" | "id">) => `${s.app}/${s.id}`;

/** Headshot crops from Anita: /images/gideon-<w>.<avif|webp>. */
export function resolveHeadshot() {
  const ws = [480, 960].filter((w) => fs.existsSync(path.join(PUBLIC, "images", `gideon-${w}.webp`)));
  if (!ws.length) return null;
  const set = (ext: string) => ws.map((w) => `/images/gideon-${w}.${ext} ${w}w`).join(", ");
  return { avif: set("avif"), webp: set("webp"), fallback: `/images/gideon-${ws[ws.length - 1]}.webp` };
}
