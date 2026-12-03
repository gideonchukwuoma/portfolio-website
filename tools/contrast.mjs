// WCAG 2.2 contrast check for every token pair in site/styles/tokens.css (owner: Anita).
//   node tools/contrast.mjs        -> prints the table; exits 1 if any pair fails.
// Translucent colours are composited over the background they sit on first.
// Glass is checked against the WORST case behind it (pure black and pure white content),
// ignoring blur (blur can only pull the backdrop towards the average, never past the extremes).

const parse = (c) => {
  if (c.startsWith("#")) {
    const h = c.slice(1);
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).concat(1);
  }
  const m = c.match(/rgba?\(([^)]+)\)/)[1].split(",").map((s) => parseFloat(s));
  return [m[0], m[1], m[2], m[3] ?? 1];
};
const over = (fg, bg) => {
  const [r, g, b, a] = parse(fg), [R, G, B] = parse(bg);
  return [r * a + R * (1 - a), g * a + G * (1 - a), b * a + B * (1 - a)];
};
const toHex = (rgb) => "#" + rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("").toUpperCase();
const lum = (rgb) => {
  const [r, g, b] = rgb.map((v) => {
    v /= 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const ratio = (fg, bg) => {
  const bgRgb = typeof bg === "string" ? over(bg, "#FFFFFF") : bg;
  const fgRgb = over(fg, toHex(bgRgb));
  const [a, b] = [lum(fgRgb), lum(bgRgb)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
};

// ---- token values (keep in sync with tokens.css) ----
const T = {
  light: {
    surface: "#F4F5F7", raised: "#FFFFFF", content: "#1D1D1F", content2: "#6B6B70",
    accent: "#0060D1", onAccent: "#FFFFFF", accentHover: "#0052B3", accentSoft: "rgba(0,96,209,0.08)",
    border: "#8A8B92", hairline: "rgba(0,0,0,0.08)", positive: "#16794A", negative: "#B42318",
    glass: "rgba(255,255,255,0.78)",
  },
  dark: {
    surface: "#0E0F12", raised: "#17181C", content: "#F2F2F4", content2: "#9A9AA2",
    accent: "#4DA3FF", onAccent: "#0E0F12", accentHover: "#7AB9FF", accentSoft: "rgba(77,163,255,0.14)",
    border: "#6C6D76", hairline: "rgba(255,255,255,0.08)", positive: "#4CC38A", negative: "#FF8A80",
    glass: "rgba(23,24,28,0.80)",
  },
  more: { // prefers-contrast: more
    light: { content2: "#4A4A4F", border: "#5E5F66", accent: "#0052B3" },
    dark: { content2: "#C2C2C9", border: "#A0A1AA", accent: "#7AB9FF" },
  },
};

const rows = [];
const check = (theme, fg, fgName, bg, bgName, min, use) =>
  rows.push({ theme, pair: `${fgName} on ${bgName}`, fg, bg: typeof bg === "string" ? bg : toHex(bg), r: ratio(fg, bg), min, use });

for (const theme of ["light", "dark"]) {
  const t = T[theme];
  const raisedRgb = over(t.raised, t.surface);
  for (const [bg, bn] of [[t.surface, "surface"], [t.raised, "surface-raised"]]) {
    check(theme, t.content, "content", bg, bn, 4.5, "body text");
    check(theme, t.content2, "content-2", bg, bn, 4.5, "secondary text");
    check(theme, t.accent, "accent", bg, bn, 4.5, "links / accent text");
    check(theme, t.accent, "focus", bg, bn, 3, "focus ring");
    check(theme, t.border, "border", bg, bn, 3, "control borders");
    check(theme, t.positive, "positive", bg, bn, 4.5, "status text");
    check(theme, t.negative, "negative", bg, bn, 4.5, "form error text");
  }
  check(theme, t.hairline, "hairline", t.surface, "surface", 1, "decorative only (not a control edge)");
  check(theme, t.onAccent, "on-accent", t.accent, "accent", 4.5, "primary button label");
  check(theme, t.onAccent, "on-accent", t.accentHover, "accent-hover", 4.5, "primary button hover");
  const softBg = over(t.accentSoft, toHex(raisedRgb));
  check(theme, t.accent, "accent", softBg, "accent-soft/raised", 4.5, "tag text");
  check(theme, t.content2, "content-2", softBg, "accent-soft/raised", 4.5, "tag text");
  // Glass: worst case backdrop is black or white content.
  for (const back of ["#000000", "#FFFFFF"]) {
    const g = over(t.glass, back);
    check(theme, t.content, "content", g, `glass/${back === "#000000" ? "black" : "white"}`, 4.5, "nav text");
    // content-2 is NOT allowed on glass (fails over worst-case backdrops); only --content.
    check(theme, t.accent, "accent", g, `glass/${back === "#000000" ? "black" : "white"}`, 3, "nav CTA fill vs glass");
  }
  const m = T.more[theme];
  for (const [bg, bn] of [[t.surface, "surface"], [t.raised, "surface-raised"]]) {
    check(`${theme}+more`, m.content2, "content-2", bg, bn, 7, "secondary text (aim AAA)");
    check(`${theme}+more`, m.border, "border", bg, bn, 4.5, "control borders");
    check(`${theme}+more`, m.accent, "accent", bg, bn, 4.5, "links");
  }
  check(`${theme}+more`, t.onAccent, "on-accent", m.accent, "accent", 4.5, "primary button label");
}

let fail = 0;
const pad = (s, n) => String(s).padEnd(n);
console.log(pad("theme", 12) + pad("pair", 36) + pad("fg", 26) + pad("bg", 10) + pad("ratio", 8) + pad("min", 5) + "use");
for (const r of rows) {
  const ok = r.r >= r.min;
  if (!ok) fail++;
  console.log(pad(r.theme, 12) + pad(r.pair, 36) + pad(r.fg, 26) + pad(r.bg, 10) + pad(r.r.toFixed(2), 8) + pad(r.min, 5) + r.use + (ok ? "" : "   <-- FAIL"));
}
console.log(fail ? `\n${fail} FAIL` : "\nall pass");
process.exit(fail ? 1 : 0);
