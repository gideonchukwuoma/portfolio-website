# Visual spec: components (owner: Anita, for Leo)

All values come from `site/styles/tokens.css`. Use token names, not raw values. Raw px values here exist only where no token is needed. Contrast figures come from `node tools/contrast.mjs`. "Ref" means the 390px-wide device reference.

**Brand rule.** The site has one accent, blue (`--accent`). Payecards consumer screens are blue, and Payecards Business screens are **gold**. Gold (and Benji's red, and Wisperia's violet) appear **only inside screenshots**. Never pull them into UI, tags, gradients or glows. `--accent` means "interactive". Don't use it for decoration (tags, quote marks, numbers). `--accent-deco` (#027DFD) is for large decorative fills only and never for text.

---

## 0. Grid and section rhythm

| | 1440 | 390 |
|---|---|---|
| Page side padding | `--gutter` = 32px, centred `max-width: var(--content-max)` (1200) | `--gutter` = 20px |
| Columns | 12 × 78px | 4 × ~75px (fluid) |
| Column gap | 24px (`--grid-gap` ≈ 28 at 1440; use 24 fixed for the 12-col grid) | 16px |
| Text measure | `max-width: var(--measure)` (68ch) for body; 56ch for intro leads | full width |

Breakpoints: 4 cols below 768, 8 cols for 768–1023, 12 cols from 1024 up. Nothing may scroll horizontally at 320px (gutter 20 → 280px content).

- **Section:** `padding-block: var(--section-y)` (96 → 160). There are no rules between sections. Contrast comes from the dark band only.
- **Section header:** mono eyebrow (`--text-mono`, uppercase, `--tracking-mono`, `--content-2`) → 16px → H2 (`--text-h2`, Geist 600, `--tracking-heading`, `--leading-heading`) → 24px → intro (`--text-lead`, `--content-2`, 56ch) → 64px desktop / 48px mobile → content.
- **Headline emphasis:** one word per headline in `--font-serif` *italic* 400, same size, `letter-spacing: -0.01em`, optically nudged down by `0.02em` (`position: relative; top: .02em`). It uses no colour change.
- **H1:** `--text-h1`, Geist 600, `--tracking-h1`, `--leading-tight`, `text-wrap: balance`.
- **Anchors:** `scroll-margin-top: var(--nav-offset)` (88px).
- **Dark band (About/Now):** `data-theme="dark"` on the section (tokens re-scope automatically). At ≥768px it's inset `margin-inline: 12px; border-radius: var(--radius-hero)` (32). Below 768px it's full-bleed with radius 0. When the whole site is already dark, the band uses `--surface-raised` as its background so it still reads as a band.

### Hero layout
- **1440:** text in cols 1–7, phone in cols 9–12 (centred). `min-height: min(100svh, 960px)`, `padding-top: 128px`, content vertically centred. Eyebrow → 24 → H1 → 24 → lead (`--text-lead`, `--content-2`, 36ch) → 40 → buttons (gap 12) → 24 → status line (`--text-small`, `--content-2`, 8px `--positive` dot).
- **390:** single column. Text first, then the phone at `--device-w: 240px`, centred, with 48px above it. `padding-top: 104px`.
- **Phone:** `--device-w: clamp(260px, 24vw, 340px)` on desktop.
- **Holo field:** behind the hero, two `radial-gradient`s using `--holo-1` and `--holo-2` (60% × 50% ellipses, 0 blur, slow 24s drift via transform), plus `--holo-3` at the pointer (`radial-gradient(480px circle at var(--mx) var(--my), var(--holo-3), transparent 70%)`). It's off under prefers-contrast and reduced transparency (the tokens go `transparent`).

### Work grid
- **1440:** row 1 is Payecards (cols 1–7) + Benji (cols 8–12). Row 2 is Green Wheels (cols 1–5) + AlatPayFlutter (cols 6–12). Row gap 24.
- **390:** one column, gap 16.

---

## 1. Phone frame (`<Device>`)

Everything scales from `--device-w` (outer frame width). The percentages are of `--device-w` unless they say otherwise.

| Part | Ref (390) | Formula |
|---|---|---|
| Outer frame | 390 wide | `width: var(--device-w)` |
| Bezel (frame → screen) | 10px | `padding: calc(var(--device-w) * 0.0256)` |
| Outer corner radius | **48px** | `calc(var(--device-w) * 0.1231)` |
| Screen corner radius | 38px | `calc(var(--device-w) * 0.0974)` (outer − bezel, concentric) |
| Frame fill | — | `--device-frame`, plus `box-shadow: inset 0 0 0 1px var(--device-rim), var(--shadow-device)` |
| Screen box | 370 wide | `aspect-ratio: 1 / <manifest.aspect>`, `overflow: hidden`, `background: <manifest.dominant>`, `container-type: inline-size` |

**How a screenshot sits inside:** a `<picture>` (AVIF source, then WebP `<img>`) absolutely fills the screen box with `width:100%; height:100%; object-fit: cover; object-position: top`. The screen box takes its aspect from the manifest, so `cover` never actually crops. `srcset` is `-480 480w, -960 960w`, and `sizes` is the rendered `--device-w` (e.g. `(min-width:1024px) 340px, 240px`). `decoding="async"`, and lazy everywhere except the hero (`fetchpriority="high"`). The dominant colour is the placeholder, so there's no layout shift.

**Dynamic Island:** always draw it, on screens with `aspect ≥ 2.0`. **Most raw screenshots already contain a baked-in island and a few don't** (e.g. `payecards/01_onboarding`). The overlay is sized to fully cover the baked one (measured at 29.1% × 8.5% of screen width, top 2.6%), so every phone looks identical:
`position:absolute; top: 2.4cqw; left: 50%; translate: -50% 0; width: 29.6cqw; height: 8.8cqw; border-radius: 999px; background: var(--island)`. It's the same in light and dark.

**Shorter screens (aspect < 2.0):** Benji, Benji Vendor and Benji CRM are 1242×2208 (16:9, older status bar). Use the same frame with **no island**. Keep the same radii. Benji Rider is 1290×2796 and gets the island. In a group, bottom-align the devices (`align-items: end`) so the taller Rider phone rises above the others instead of floating.

**Side-button hints** sit outside the frame, `position:absolute`, width `calc(var(--device-w)*0.0077)` (3px at ref), fill `--device-button`, `border-radius: 2px 0 0 2px` on the left and `0 2px 2px 0` on the right. Positions are a % of frame height:
- Left: Action button `top 17%`, `height 4.5%`. Volume up `top 24%`, `height 7%`. Volume down `top 33%`, `height 7%`.
- Right: side button `top 26%`, `height 11%`.
- At `--device-w < 160px` (Benji strip on mobile), drop the buttons.

**Specular (hero only):** `::after` over the screen, `background: radial-gradient(60% 40% at var(--lx,30%) var(--ly,20%), rgba(255,255,255,.18), transparent 70%)`, `mix-blend-mode: soft-light`, `border-radius` inherited. It's off under reduced motion and on touch (static at 30%/20%, opacity .5).

**Contact shadow:**
- *Hero:* an ellipse under the phone, `width: 70%; height: calc(var(--device-w)*0.06); bottom: calc(var(--device-w) * -0.09)`, `background: radial-gradient(closest-side, var(--contact-shadow), transparent)`, `filter: blur(12px)`. It moves **opposite the pointer** via `translate: var(--sdx) 0` (max ±12px = `--pointer-shadow-max`). It also scales with the breathing (scale 1 → 0.98 as the phone grows 1 → 1.01, same 6s).
- *Work cards / case studies:* use the `.float` + `.float-shadow` pair from tokens (same `--float-delay`). The structure is `<div class="device-slot" style="position:relative"> <div class="float"><Device/></div> <div class="float-shadow" aria-hidden></div> </div>`. Phase offsets are 0, 1.2s, 2.4s, 3.6s. Pausing: an ancestor `[data-inview="false"]` (IntersectionObserver) or `html[data-hidden]` (visibilitychange), both handled in tokens.css. The hero **never** gets `.float`.

**Tilt (hero):** the outer wrapper gets `perspective: 1200px`. The inner wrapper gets `rotateX/rotateY` up to `--tilt-max-hero` (8°) with springs 170/22. On touch, tilt comes from scroll progress (rotateX 0 → 6° over the hero's height).

---

## 2. Glass nav pill and floating layer

- **Desktop:** `position: fixed; top: 16px; left: 50%; translate: -50% 0; width: min(100% - 32px, 1200px)`. Height 60 → **52 when condensed** (scrollY > 80; 250ms `--ease-out`, height via padding, no layout shift below). `padding: 6px 6px 6px 20px`, `border-radius: var(--radius-pill)`.
- **Material:** `background: var(--glass-tint); backdrop-filter: var(--glass-filter); -webkit-backdrop-filter: var(--glass-filter); box-shadow: inset 0 0 0 1px var(--glass-border), 0 0 0 1px var(--glass-edge), var(--glass-shadow)`.
- **Specular edge:** `::before` with `inset:0; border-radius:inherit; padding:1px; background: radial-gradient(160px circle at var(--px) var(--py), var(--glass-specular), transparent 70%); mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)` (a 1px ring that lights near the pointer). Pointer-local coordinates come from the shared rAF pointer store.
- **Contents:**
  - Wordmark "Gideon Chukwuoma", Geist 600 16px, `--content`.
  - Links Work · Experience · About · Contact, Geist 500 15px, `--content`. Each is a 44px-tall hit area with `padding-inline: 14px` and radius pill. Hover background is `color-mix(in srgb, var(--content) 6%, transparent)`.
  - **Current section** (`aria-current="true"`): 2px `--accent` underline, 16px wide, centred, 6px below the text baseline. The text colour stays `--content`.
  - CTA "Email me" is a primary button, 44px high, radius **pill** (concentric with the nav).
- **Text rule:** only `--content` text on glass. `--content-2` is **not allowed** on glass (it fails over worst-case backdrops). Light glass content is 9.95:1 worst case; dark is 8.41:1.
- **Mobile (<768):** a bar `top: 8px; inset-inline: 12px; height: 52px`, same material. Wordmark on the left. On the right, a "Menu" button (44×44 minimum, visible text "Menu" + icon, `aria-expanded`, `aria-controls`).
- **Index menu:** full screen, it **replaces** the bar (no glass on glass). Background is `--glass-tint` + `--glass-filter`, but at `color-mix(in srgb, var(--surface) 92%, transparent)`. Links are stacked, `--text-h2` Geist 600, 64px rows, with hairline dividers. Close button top right (44×44). Focus trap, Escape closes it, and focus returns to Menu. Open with a 250ms opacity + 8px rise using `--ease-out`; reduced motion is opacity only.
- **Floating Contact pill (mobile, after the hero):** `position: fixed; right: 16px; bottom: calc(16px + env(safe-area-inset-bottom))`, height 48, padding 0 20, same glass, text "Email" `--content` 15/500. It hides while the Contact section is in view.
- **Reduced transparency / no backdrop-filter / more contrast:** the tokens turn the material into solid `--surface-raised` with a `--hairline` (or `--border`) edge, and the specular goes transparent. No extra CSS is needed.

---

## 3. Buttons

| | Primary | Secondary | Text link button |
|---|---|---|---|
| Height | 52 (≥768) / 48 | 52 / 48 | 44 hit area |
| Padding | 0 24px | 0 24px | 0 4px |
| Radius | `--radius-control` (12); pill inside the nav | 12 | — |
| Font | Geist 500 16px, `letter-spacing: -0.01em` | same | Geist 500 16px |
| Fill | `--accent` | `--surface-raised` | none |
| Text | `--on-accent` (5.84 light / 7.30 dark) | `--content` | `--accent` |
| Edge | none (the fill is the edge) | `1px solid var(--border)` (3.11–3.73:1) | — |
| Shadow | `--shadow-control` | `--shadow-control` | — |
| Hover | bg `--accent-hover` (on-accent 7.35 / 9.32) | bg `color-mix(in srgb, var(--content) 4%, var(--surface-raised))` | underline 1px, offset 4px |
| Press | `scale: .98`, 120ms | same | — |
| Icon | — | trailing "→" 16px, 8px gap, `translateX(3px)` on hover (`--dur-micro`, `--ease-out`) | same arrow |

- **Magnetic** (hero "Email me" and the Contact CTA only): an outer wrapper translates toward the pointer, up to `--magnet-max` (6px) within `--magnet-radius` (60px) of the button's edge. The label inside moves an extra 30% of that (parallax). It springs back with 170/22. It's off on `(pointer: coarse)` and under reduced motion (the token goes to 0). Keyboard parity: `:focus-visible` shows the hover fill, with no translate.
- **Copy email:** a secondary button with the mono email text plus a "Copy" icon button (44×44, `aria-label="Copy email address"`). On success, the label changes to "Copied" for 2s. It uses `role="status"` live text, not a toast.

## 4. Focus ring (all interactive elements)

`outline: 2px solid var(--focus); outline-offset: 2px;` It follows `border-radius` (modern browsers). Show it on `:focus-visible` only.

- On filled accent buttons, the offset gap shows the surface, so the ring is measured against the surface (5.36 / 7.30).
- On cards that are links, `outline-offset: 4px` at radius 20.
- On images and devices, the ring wraps the card, not the image.
- In the dark band, the tokens re-scope it (it becomes `#4DA3FF`).
- `@media (forced-colors: active) { outline-color: Highlight }`.
- Never `outline: none` without this replacement.

The skip link is visually hidden until focused, then appears at `top: 12px; left: 12px` as a primary button (z above the nav).

---

## 5. Cards

### 5.1 Work card (`/work/[slug]` link)
- **Container:** `border-radius: var(--radius-card)` (20), `padding: 32px` (desktop) / 20px, `overflow: hidden`.
  - **Light:** `background: var(--surface)` (same as the page) + `box-shadow: 0 0 0 1px var(--hairline), calc(-8px*var(--rise)) calc(-8px*var(--rise)) 24px var(--neu-light), calc(8px*var(--rise)) calc(8px*var(--rise)) 24px var(--neu-dark), var(--shadow-ambient)`, `translate: 0 calc(-4px * var(--rise))`. `--rise` goes 0 → 1 over the entry range (once).
  - **Dark:** `background: var(--surface-raised); box-shadow: var(--shadow-card)` (inner highlight + hairline) + the same lift.
- **Media area** (top): height 360 (desktop) / 280 (mobile), `border-radius: 12px`, `background: radial-gradient(80% 70% at 50% 100%, var(--surface-sunken), transparent)`. Devices sit bottom-centred in it, with 24px between the bottom of the device and the area edge (room for the contact shadow).
  - **Payecards:** two phones, `--device-w` 200 / 150. Consumer `02_home` is in front. Business `01_home` is behind, offset 34% of device width to the right and 16px up, at `scale .94`. Floats use delays 0 / 1.2s. Swap to the `_dark` ids when dark.
  - **Benji:** four phones in one row: Benji, Vendor, Rider, CRM. `--device-w` 140 desktop / 76 mobile, gap 12 / 6, bottom-aligned, delays 0 / 1.2 / 2.4 / 3.6s.
  - **Green Wheels / AlatPayFlutter:** a code panel (`--surface-sunken`, radius 12, Geist Mono 13/1.6, padding 20), no device.
- **Meta** (24px under the media): eyebrow mono `Company · 2025–now` `--content-2` → 8 → title H3 (`--text-h3`, 600) → 8 → one-line outcome (`--text-body`, `--content-2`, 2 lines max) → 16 → tags.
- **Tags:** a `<ul>` of chips. Height 28, `padding: 0 10px`, radius pill, `1px solid var(--hairline)`, Geist Mono 12px uppercase `--tracking-mono`, colour `--content-2` (4.86 / 5.30 on card). **They aren't accent-coloured**, because they aren't interactive.
- **Arrow affordance:** top-right of the meta. A 40×40 circle with `1px solid var(--border)` and a "→" 18px `--content`. On card hover or focus, it fills `--accent`, the arrow turns `--on-accent`, and it moves `translateX(2px)`.
- **Pointer:** tilt on the outer wrapper ±`--tilt-max-card` (4°, `perspective: 1200px`). The float is on the inner device wrappers (they never share a transform). Sheen: `::after` with `background: radial-gradient(420px circle at var(--lx) var(--ly), var(--sheen), transparent 60%)`, opacity 0 → 1 on hover **and** on `:focus-visible` (shown centred). The dynamic key shadow offsets away from the pointer by `--sdx/--sdy` (≤12px).
- The whole card is one `<a>` (the title is the accessible name, and the media is `alt=""` inside the link because the title carries the meaning). Alternatively, the title is a link with a `::after` stretched over the card.

### 5.2 Timeline entry (Experience and Education, one component)
- **Desktop grid:** `grid-template-columns: 160px 32px 1fr`.
  - Column 1: dates, mono `--text-mono` `--content-2`, right-aligned, `padding-top: 4px`.
  - Column 2: the spine.
  - Column 3: content.
- **Mobile:** `24px 1fr`. Dates move above the role.
- **Spine:** a 2px track centred in column 2, `background: var(--hairline)`, running through the whole list. The progress fill is a 2px `--accent` line with `transform: scaleY(var(--progress)); transform-origin: top`. It's scroll-linked and transform-only. Under reduced motion it's a static full `--border` line.
- **Dot:** 15×15, `border-radius: 50%`, `background: var(--surface)`, `border: 2px solid var(--border)`, centred on the spine and aligned to the role's first line. Once revealed (or once the progress has passed it), the border is `--accent`.
- **Content:**
  - Role: Geist 600 20px `--content`.
  - Company: link `--accent` 16/500, with "↗" when external. `aria-label` includes "(opens site)" only if it uses `target=_blank`; otherwise there's no new tab.
  - Type line: `--text-small` `--content-2`.
  - Impact line: `--text-body` `--content`, 60ch.
  - "Case study →": a text link button.
  - "Present": a badge, mono 12 uppercase `--positive` (4.98 / 8.65) with a 6px `--positive` dot. It uses `--positive` only, with no fill.
- **Spacing:** 48px between entries (desktop), 40px (mobile). Each entry reveals once (opacity plus a `--reveal-rise` translate, `--dur-reveal`, `--ease-out`, stagger `--stagger`).
- **Education (one entry):** the same markup inside a card: `--surface-raised`, radius 20, padding 24 (desktop 32), `box-shadow: var(--shadow-card)`. It has the dot but no track (no line for a single item).

### 5.3 Testimonial (`<figure>`)
- **Card:** `--surface-raised`, radius 20, padding 32 / 24, `box-shadow: var(--shadow-card)`, `display:flex; flex-direction:column; gap:24px`.
- **Quote mark:** an "“" glyph, `--font-serif`, 56px, line-height .6, `--content-2`, `aria-hidden`.
- **Quote:** `<blockquote>`, Geist 400 `--text-lead` (19 → 22), `--content`, `line-height: 1.45`, `text-wrap: pretty`.
- **`<figcaption>`:** name Geist 600 16px `--content`. Below it, title · company in `--text-small` `--content-2`; the company may be an `--accent` link. If the title is TODO, render name · company only.
- **Layout:** a 2×2 grid on desktop (6 cols each, gap 24). On mobile, a horizontal `scroll-snap-type: x mandatory` row: cards at `width: 85%`, gap 16, `scroll-padding-inline: 20px`. Every card is reachable by Tab (the content has no focusable elements, so the scroller gets `tabindex="0"`, `role="region"`, `aria-label="Testimonials"`).
- **"More testimonials":** a secondary button that toggles `aria-expanded`.

### 5.4 Skill group
- No card chrome. The group is `border-top: 1px solid var(--hairline); padding-top: 16px`.
- Heading: mono uppercase `--text-mono` `--content-2` (`<h3>` styled small).
- Items: a `<ul>` with no bullets, `--text-body` `--content`, 8px row gap.
- **Grid:** 3 columns on desktop (4 cols each, row gap 48), 2 on tablet, 1 on mobile.
- **Optional "used in" link:** a small `--accent` text link "Payecards →" that reveals on hover **and** `:focus-within`, and is always visible on touch.

### 5.5 Credential card (only if certifications exist; otherwise omit the section)
- **Card:** `--surface-raised`, radius 20, padding 24, `box-shadow: var(--shadow-card)`, `display:grid; grid-template-columns: 40px 1fr; gap: 16px`.
- **Issuer mark:** 40×40, radius 10, `--surface-sunken`, mono 13 monogram `--content-2`. Use a real logo only with permission.
- **Text:** name Geist 600 18px. Issuer · issued (· expires) in `--text-small` `--content-2`. Then "Verify ↗", an `--accent` link with a 44px hit area.
- **Grid:** 3 columns desktop, 2 tablet, 1 mobile.

### 5.6 Proof strip
A mono stat row. Each stat's value is Geist 600 `--text-h3` `--content`, and its label is mono 12 uppercase `--content-2`. It has 4 columns divided by `1px var(--hairline)` verticals (desktop) and a 2×2 grid on mobile. Stat tiles get the same `--rise` depth as work cards in light mode.

---

## 6. Anatomy (layer planes)

- **Planes:** four, each the size of the screen box (370 × 804 at ref, scaled with `--device-w`). The radius is the screen radius (`calc(var(--device-w)*0.0974)`).
  - 01 Interface = the Payecards `02_home` screenshot itself (inside the device frame).
  - 02 State, 03 Services and 04 Delivery are **frosted planes**: `background: color-mix(in srgb, var(--surface-raised) 86%, transparent)`, `border: 1px solid var(--hairline)`, `box-shadow: var(--inner-highlight), var(--shadow-key)`, plus a technical grid `background-image: linear-gradient(var(--hairline) 1px, transparent 1px), linear-gradient(90deg, var(--hairline) 1px, transparent 1px); background-size: 24px 24px`. **They don't use backdrop-filter** (they're content, not the floating layer, and four large blurred planes in 3D are too expensive).
  - Plane content: a mono label row at the top (padding 20), then code or a schematic in Geist Mono 13/1.6 `--content`.
- **Disassembly (desktop, pinned ≤150vh):** container `perspective: 1800px`. The stack goes from `rotateX(0) rotateZ(0)` at 0–25% to `rotateX(52deg) rotateZ(-32deg)` by 50%. Planes separate on Z: layer *n* at `translateZ(calc(var(--p) * (3 - n) * 110px))`, so the screen ends up nearest. It's driven by one scroll progress value `--p` (0–1), transform-only.
- **Bracket labels:** stay screen-aligned (not rotated), on the left column (cols 1–4). The text `[ 01 — INTERFACE ]` is Geist Mono 500 `--text-mono`, uppercase, `--tracking-mono`. Brackets and the em dash are `--content-2`; the number and word are `--content`. The number is not accent-coloured. 8px below it is the callout title (Geist 600 20px), then 8px, then the body (`--text-small`/16px `--content-2`, 32ch). Labels fade in with opacity + `--reveal-rise` as each layer separates.
- **Connector lines:** an absolutely-positioned SVG overlay. Each is a 1px line in `--border` from the label's right edge to the plane edge's projected point (measure once per resize with `getBoundingClientRect`, never in the scroll loop). At the label end there's nothing. At the plane end there's a 5px dot (`--surface` fill, 1px `--border` stroke). Draw-in uses `stroke-dashoffset` driven by the same `--p`.
- **Reduced motion:** no pin and no 3D. The planes sit as a 2D stack, each offset `translate(n*16px, n*-16px)`, with the four labels as a static list beside it. The connectors are drawn at full length.
- **Mobile/touch:** no pin. Show one block per layer, stacked: label, then title + body, then the plane (2D, full width, `aspect-ratio: 4/3`, `object-position: top` for the screenshot). Each block reveals once.

---

## 7. Headshot

- **Files:** `/images/gideon-480|960.avif|webp`, a 4:5 crop (920×1150 source, chest-up). Manifest key `"images/gideon"` holds `backdrop: #151414` (corners) and `backdropCenter: #252221` (behind the head).
- **About band (dark):** a 4:5 box, radius 20, `background: #151414` placeholder, `box-shadow: inset 0 0 0 1px rgba(255,255,255,.08)` (on a pseudo-element over the image). Width: 4 cols desktop (≈ 384px), 100% max 320px on mobile.
- **`/images/gideon-cutout-960.webp`** (alpha, 960×1200): for **light** surfaces only (e.g. the OG image). The figure is cut by the frame at the sides and bottom (the suit runs off the edges). So it must sit flush with the bottom edge of its container, or fade out with `mask-image: linear-gradient(#000 80%, transparent)`. Never float it mid-card.
- **Never put the black rectangle on a light surface.**

---

## 8. Dark-mode differences (summary)

| | Light | Dark |
|---|---|---|
| Depth | ambient + key drop shadows; neumorphic rise pair on `--surface` panels | 1px top inner highlight + hairline ring + lift; neumorphic pair is `transparent` |
| Work card bg | `--surface` (rises out of the page) | `--surface-raised` |
| Primary button label | white on #0060D1 | #0E0F12 on #4DA3FF |
| Glass | white .78 | #17181C .80 |
| Device frame | #1C1D21, rim #3A3B41 | #2A2B30, rim #4A4B52 (so the frame separates from the page) |
| Screenshots | light ids | use `darkId` when the effective theme is dark |
| Holo | blue at 10% / 8% | blue at 10% / 12% |

**Theme for screenshots:** to respect the manual toggle, render both `<picture>`s and hide one with `[data-theme] / prefers-color-scheme` CSS. Only the visible one loads if both are `loading="lazy"` and the hidden one is `display:none`. Alternatively, choose in JS from the resolved theme after hydration. Your call, Leo.

## 9. Motion quick reference
Reveal: opacity 0 → 1 and `translateY(var(--reveal-rise))` → 0, `var(--dur-reveal) var(--ease-out)`, once, stagger `var(--stagger)`. Micro: `var(--dur-micro) var(--ease-out)`. Springs come from `--spring-stiffness/--spring-damping` (read them with `getComputedStyle` once). Under reduced motion, the tokens zero the rise, magnet and tilt, and `.float` stops, leaving crossfades only.
