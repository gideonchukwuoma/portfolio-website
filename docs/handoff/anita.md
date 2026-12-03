# Anita: handoff notes (design system and images)

## What's done
- `site/styles/tokens.css`: all tokens. Light on `:root`/`[data-theme="light"]`. Dark under `@media (prefers-color-scheme: dark) :root:not([data-theme="light"])` **and** `[data-theme="dark"]`, on any element, so the About band's `data-theme="dark"` re-scopes tokens locally. There are also prefers-contrast, reduced-transparency and no-backdrop-filter fallbacks, plus `.float`/`.float-shadow` with `@keyframes float`/`floatShadow`. Pausing honours `[data-inview="false"]`, `html[data-hidden]` and `[data-paused]`.
- `tools/contrast.mjs`: the contrast check (`node tools/contrast.mjs`, exits 1 on failure). Every ratio is in the tokens.css comments.
- `tools/process-images.mjs`: the image pipeline (`cd tools && node process-images.mjs`). It's incremental and skips outputs newer than their source; `--force` rebuilds everything. A full rebuild takes ~15 min on 2 cores (AVIF effort 6).
- `tools/cutout.py` (needs `tools/venv` with rembg; the model lives in `~/.rembg`, outside the repo) writes `tools/build/gideon-cutout.png`. The pipeline encodes it if present.
- `site/public/work/**`: 82 screens × {480,960} × {avif,webp} = 328 files, plus `manifest.json` (83 keys: 82 screens + `images/gideon`).
- `site/public/images/gideon-{480,960}.{avif,webp}` + `gideon-cutout-960.webp`.
- `site/docs-design/SPEC.md`: the component spec.
- Every shot John references is in the manifest (checked).

## For Leo
- **Token names you asked for all exist.** New ones you can use:
  - `--accent-hover`, `--accent-soft`, `--accent-deco` (decorative fills only)
  - `--border` (control edges ≥3:1; use this, not `--hairline`, for inputs and secondary buttons)
  - `--positive`, `--negative` (form errors: please replace the hard-coded `#b42318` / `#ff8a80` in globals.css; same values, now tokenised)
  - `--surface-sunken`, `--shadow-card`, `--shadow-control`, `--shadow-device`, `--inner-highlight`, `--neu-light/--neu-dark`, `--contact-shadow`
  - `--glass-filter`, `--glass-edge`, `--glass-specular`, `--glass-shadow`
  - `--sheen`, `--holo-1..3`, `--device-*`, `--island`
  - the type scale `--text-*`, spacing `--space-*`, `--section-y`, `--gutter`, durations/easings, and the spring/magnet/tilt values
- **Glass rule:** only `--content` text on glass. `--content-2` fails over worst-case content behind the nav.
- **`--glass-tint` changed from the plan:** light `.62 → .78`, dark `.58 → .80`. At the plan values, worst case (pure black content behind light glass, pure white behind dark glass): light CTA fill vs glass was 2.18:1, and dark nav text (`--content`) was **3.89:1, failing 4.5**, with the CTA at 1.66:1. At .78/.80: 9.95 and 8.41 for text, and 3.45 and 3.58 for the CTA. Blur and saturation still read as glass at these values.
- **Manifest:** `images/gideon` has extra fields `backdrop` and `backdropCenter`. Your `ManifestEntry` type is fine with that (extra keys are ignored), but don't iterate the manifest assuming every key is a phone shot.
- **Mixed aspects:** most screens are 2.1727, Benji Rider is 2.1674, Benji/Vendor/CRM are **1.7778** (16:9, no island), and Payecards `01_onboarding*_dark` are **2.0254**. Size the screen box from `aspect` (don't hard-code 1320×2868). The frame rules for island/no-island are in SPEC §1.
- **Dynamic Island:** most screenshots have it baked in, some don't. Always draw the overlay (SPEC §1 values) so all phones match.
- **The `.float-shadow` I ship** is self-positioned (`position:absolute; left:50%; bottom:-18px`) and its keyframes include `translate3d(-50%,0,0)`. Its parent needs `position: relative`. If you already position it differently, keep my keyframes' translate in mind, or tell me and I'll split position from animation.

## Decisions Max should review
1. **`--content-2` light is `#6B6B70`, not the plan's `#6E6E73`.** The plan value passes on surface (4.65) but measures exactly 4.50 on accent-soft tag fills: zero margin. The new value gives 4.86 / 5.30 / 4.71. (SPEC now draws tags with a hairline border and no accent fill, but the token stays safe either way.)
2. **The glass tints were raised** (see above).
3. **A light `prefers-contrast: more` palette was added** (`content-2 #4A4A4F`, `border #5E5F66`, `accent #0052B3`) along with a dark one. All of them are in the table.
4. **Headshot crop:** 920×1150 from (120,0) of the source. That gives about 6% headroom and ends mid-chest above the jacket buttons. The 960 variant is a 4% upscale of that crop, which isn't visible.
5. **Cut-out shipped** (`gideon-cutout-960.webp`, rembg `isnet-general-use` with alpha matting). The suit and shoulder edges are clean. There's a **faint dark fringe in the hair at 1:1**, which is fine at display size on light grey but not perfect. Use it only for light contexts (OG image). The site's main placement stays the dark About band with the normal crop. Drop the file if you disagree.
6. **The anatomy planes are "frosted" without `backdrop-filter`.** They're a translucent fill plus a technical grid, because the brief limits glass to the floating layer, and 4 blurred 3D planes would cost too much.

## Open questions for Gideon (via Max)
1. **Payecards dark onboarding** (`01_onboarding_dark`, `_2_dark` … `_5_dark`) is a **different capture** from the light set. It's 786×1592 with no status bar, an older layout ("Get Started" / "Learn More" buttons), and a Dynamic Island drawn in. It's consumer Payecards, not the excluded Business Dark set, so I processed it as instructed. Because it's narrower than 960, its `-960` files are upscaled 786→960 (soft). **Recommendation:** don't pair it with the light onboarding as "the same screen in dark". Either re-capture it on the simulator (runbook) or leave the dark onboarding out of the gallery. Leaving it out is up to John and Max.
2. **Benji Vendor `04` and others show the vendors' and riders' real names and phone or address fields.** Gideon chose to show them as published, so I've left that as it is. Just flagging that `benji-rider/01–02` show a rider's name and email, and John has already avoided `benji-crm/02`.

## Numbers
- Total output: **work/ 8.77 MB** (AVIF 3.27 MB + WebP 5.69 MB across 82 screens). A browser downloads one format, so the real cost per screen is ~10–25 KB at 480 and ~20–60 KB at 960 (AVIF). **images/ 163 KB** (headshot set 92 KB + cut-out 76 KB).
- No raw PNGs are in `site/public` (checked: 0 `.png` files). Metadata is stripped (0 EXIF/ICC/XMP chunks), and everything is sRGB.
