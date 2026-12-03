# Phase 1 Plan — Portfolio Rebuild (for approval)

Built against `docs/REDESIGN_BRIEF.md`. **Nothing is coded until Gideon approves this plan.**

---

## 1. In one sentence each

- **Audience:** engineering managers and recruiters hiring a remote Flutter engineer for fintech or payments.
- **Primary action:** email Gideon (`gideon.dart@gmail.com`); a booking link is added if he provides one.
- **Thesis:** *"A Flutter engineer whose apps you can take apart."* The site opens on a real Payecards screen, then scroll lifts it apart into the layers Gideon actually builds.

---

## 2. Screenshot audit (done before planning, so the plan is built on real assets)

| App | Status | Verdict |
|---|---|---|
| **Payecards** (25 iOS, 1320×2868) | Light + dark for home, wallet, transfer amount → preview → success, cards, buy crypto; 6 onboarding slides | **Strong. The hero and anatomy will use `02_home`.** The test-data names ("John Smith Does") are fine. `01_onboarding_6` has Log in / Sign up buttons, so it's treated as auth and excluded. |
| **Payecards Business** (26 iOS) | Home, gateway, payroll, users, banking (light + dark); 8 onboarding (light) | **Good, with three problems.** (1) `08_banking` shows an account holder name and a full **IBAN**. Excluded unless Gideon confirms both are dummy dev data. (2) The `Payecards Business Dark 1–8.png` onboarding set is **786×1592** with a different status bar, so it doesn't match. Excluded; the light onboarding set is used. (3) `00_auth_entry` is excluded, as agreed. |
| **Wisperia** (13 iOS) | Complete | Good. Lead with Discover. Hide the "0 Days" streak cards. |
| **Benji** (30 App Store shots) | Complete | Shown as published, as Gideon decided. One strong shot per app in a 4-phone system strip. |
| **benjiexpress.com** | Not captured yet | Needs the runbook's website step. The case study falls back to a link card until it's done. |
| **Green Wheels** | No screenshots | The case study uses code excerpts, a flow diagram and the app icons. |

**Brand note:** Payecards is blue and Payecards Business is gold. The site's accent stays one blue, so the Business case study gets its gold from the screenshots, not from the site's UI.

---

## 3. Final tokens

### Color (contrast computed, WCAG AA)
| Role | Light | Dark | Contrast vs surface |
|---|---|---|---|
| `surface` | `#F4F5F7` | `#0E0F12` | — |
| `surface-raised` | `#FFFFFF` | `#17181C` | — |
| `content` | `#1D1D1F` | `#F2F2F4` | 15.4 / 17.1 |
| `content-2` | `#6E6E73` | `#9A9AA2` | 4.65 / 6.86 |
| `accent` | `#0060D1` | `#4DA3FF` | 5.36 / 7.3 |
| `on-accent` | `#FFFFFF` | `#0E0F12` | 5.84 / 7.3 |
| `hairline` | `rgba(0,0,0,.08)` | `rgba(255,255,255,.08)` | decorative |
| `focus` | `#0060D1` 2px + 2px offset | `#4DA3FF` | ≥3:1 |

There's one accent and no secondary colors. Status green and red are used only where the meaning is real (a "Present" role badge).

### Type
- **Display:** *Instrument Serif Italic*, used for **one emphasis word per headline** ("apps you can *take apart*"), plus **Geist** 600 for the rest of the headline.
  - *Why it fits Gideon:* the italic serif is the human voice, Geist is the engineer, and the contrast between them is the thesis. It's not the cream + serif + terracotta template: the surfaces are cool grey, the serif is never used for body text, and there's no warm palette.
- **Body/UI:** Geist 400/500, 17px on mobile and 18px on desktop, line height 1.5.
- **Utility:** Geist Mono 500, 12–13px, uppercase, +4% tracking, for the `[ 01 — INTERFACE ]` labels, dates, stack tags and stats.
- **Scale (clamp):** H1 44→112, H2 32→56, H3 22→28, body 17→18, small 14, mono 12→13.
- Self-hosted with `next/font` (the `geist` package plus `Instrument_Serif` from `next/font/google`), with `display: swap` and size-adjust, so there's no layout shift.

### Space, radius, depth
- 8px grid. Sections 96px on mobile and 160px on desktop. Max width 1200px. Text measure 68ch.
- Radii: 12 for controls, 20 for cards, 32 for hero surfaces, and 48 for device frames (matching iPhone corners at scale).
- Shadows: ambient `0 1px 2px rgba(0,0,0,.06)` plus a key shadow `0 24px 48px -12px rgba(0,0,0,.18)`. On dark surfaces, a 1px top inner highlight replaces the drop shadow.
- Glass: `blur(20px) saturate(160%)`, light `rgba(255,255,255,.62)`, dark `rgba(23,24,28,.58)`, a 1px inner highlight, and a solid fallback under reduced transparency.

---

## 4. Wireframes

### Home — 1440px
```
┌──────────────────────────────────────────────────────────────────────────┐
│  (glass pill)  Gideon Chukwuoma     Work  Experience  About  Contact  [Email me] │
├──────────────────────────────────────────────────────────────────────────┤
│  [ FLUTTER · ANDROID & iOS · SINCE 2020 ]                ┌────────────┐  │
│                                                          │            │  │
│  Production fintech apps                                 │  Payecards │  │
│  you can *take apart*.                                   │   02_home  │  │
│                                                          │  (tilts to │  │
│  Flutter engineer shipping Android & iOS                 │   pointer) │  │
│  apps for fintech, payments and delivery.                │            │  │
│                                                          └────────────┘  │
│  [ Email me ]  [ See the work → ]                            ~shadow~    │
│  ● Open to contract work · Enugu, WAT (UTC+1)                            │
├──────────────────────────────────────────────────────────────────────────┤
│  ANATOMY (pinned ≤150vh)                                                 │
│        [01 INTERFACE]  ──  ▭  screen                                     │
│        [02 STATE]      ──  ▭  HomeViewModel → reactive balances          │
│        [03 SERVICES]   ──  ▭  REST · websockets · KYC capture            │
│        [04 DELIVERY]   ──  ▭  Shorebird OTA · App Store · Play           │
├──────────────────────────────────────────────────────────────────────────┤
│  SELECTED WORK                                                           │
│  ┌──────────────── Payecards ────────────────┐ ┌──── Benji ────────────┐ │
│  │ 2 floating phones (blue + gold)           │ │ 4-phone system strip  │ │
│  │ Fintech · Stacked · iOS/Android    →      │ │ Delivery · 4 apps  →  │ │
│  └───────────────────────────────────────────┘ └───────────────────────┘ │
│  ┌──── Green Wheels ─────────────┐ ┌──────── AlatPayFlutter ───────────┐ │
│  │ code + flow diagram           │ │ code snippet + pub.dev badge      │ │
│  └───────────────────────────────┘ └───────────────────────────────────┘ │
├──────────────────────────────────────────────────────────────────────────┤
│  PROOF   Since 2020 · 4-app Benji platform · 1 open-source SDK · {{apps shipped, confirmed}} │
├──────────────────────────────────────────────────────────────────────────┤
│  EXPERIENCE  │●  Mercor ............ 2026–now                            │
│  (timeline,  │●  Payecards ......... 2025–now  → case study              │
│   line draws │●  Teranium .......... 2024–25   → Green Wheels            │
│   on scroll) │●  Webxiel · BOMACH → Benji · Chitory · Script Route       │
├──────────────────────────────────────────────────────────────────────────┤
│  EDUCATION (single card, same style) · SKILLS (5 grouped columns)        │
│  CERTIFICATIONS (hidden until real ones are supplied)                    │
│  PROJECTS  Wisperia · Suitess  (rows with tags + links)                  │
├──────────────────────────────────────────────────────────────────────────┤
│  ABOUT / NOW  (dark band)  [headshot]  short bio · Now: Payecards,       │
│               Mercor, Altior, Eduralabs                                  │
├──────────────────────────────────────────────────────────────────────────┤
│  TESTIMONIALS  4 cards (BOMACH, Webxiel, Altior, Teranium) + "More"      │
├──────────────────────────────────────────────────────────────────────────┤
│  Let's build something people *trust*.      [ gideon.dart@gmail.com ⧉ ]  │
│  form: name · email · message  → Formspree                               │
├──────────────────────────────────────────────────────────────────────────┤
│  footer: GitHub · LinkedIn · X · Resume · © 2026 · Built with Next.js    │
└──────────────────────────────────────────────────────────────────────────┘
```

### Home — 390px
```
┌──────────────────────────┐
│ Gideon C.          ☰ menu│  ← glass bar; full-screen index menu
├──────────────────────────┤
│ [FLUTTER · SINCE 2020]   │
│ Production fintech       │
│ apps you can *take       │
│ apart*.                  │
│ short line               │
│ [Email me]               │
│ [See the work →]         │
│      ┌────────┐          │
│      │ phone  │ tilt via │
│      │        │ scroll   │
│      └────────┘          │
├──────────────────────────┤
│ ANATOMY: layers stack    │
│ vertically, each with    │
│ label + 2-line callout   │
│ (no pin on mobile)       │
├──────────────────────────┤
│ WORK: 4 cards stacked,   │
│ phones float             │
├──────────────────────────┤
│ proof (2×2 grid)         │
│ experience timeline      │
│ education · skills       │
│ projects · about         │
│ testimonials (swipe)     │
│ contact                  │
└──────────────────────────┘
   floating glass "Email" pill bottom-right after the hero
```

### Case study — `/work/payecards` (1440px)
```
┌──────────────────────────────────────────────────────────────────────┐
│ ← All work                                     Payecards · 2025–now  │
│ Two fintech apps, *one* codebase culture.                            │
│ Role · Stack · Platforms · Team   (mono spec row)                    │
│        [ consumer phone ]   [ business phone ]   ← float, offset     │
├──────────────────────────────────────────────────────────────────────┤
│ 01 Problem   │ text                                                  │
│ 02 Role      │ text                                                  │
│ 03 Decisions │ KYC purge refactor  [code excerpt] [before/after]     │
│              │ Stacked MVVM        [diagram]                         │
│              │ Transfer flow       [3 phones: amount→preview→done]   │
│ 04 Outcome   │ text (no invented metrics)                            │
├──────────────────────────────────────────────────────────────────────┤
│ Light ⟷ Dark toggle on the gallery (same screens, both themes)       │
├──────────────────────────────────────────────────────────────────────┤
│ Next: Benji →                                                        │
└──────────────────────────────────────────────────────────────────────┘
```
Numbered markers (01–04) are used here because the content really is a sequence.

---

## 5. Hero → Anatomy storyboard (scroll progress through the pinned section)

| Progress | What's on screen |
|---|---|
| **0%** | The hero phone (Payecards `02_home`) faces front, tilting with the pointer, with soft light following the cursor. |
| **25%** | The phone straightens and moves to the center. The **Interface** layer (the screenshot) separates forward by 40px. Label `[ 01 — INTERFACE ]` and its callout fade in on the left. |
| **50%** | **State** plane appears behind it: a frosted card showing a real `HomeViewModel` excerpt (balances stream, Stacked `reactiveServices`). Label `02` appears. |
| **75%** | **Services** plane: a schematic of REST + websocket + KYC capture, where retaken images are purged from disk and memory. Label `03` appears. |
| **100%** | **Delivery** plane: Shorebird OTA patch → App Store / Play badges. All four layers are spread out with labels aligned, and the section unpins into Selected Work. |

**Reduced motion:** the same four layers render as a static, labeled, slightly offset stack, with no pinning.
**Mobile / touch:** no pinning; the layers are listed vertically and each one reveals once.

The code excerpts shown on the State and Services planes are **short, non-sensitive snippets**: architecture shape only, no endpoints, keys or business logic. Gideon approves each one before it ships.

---

## 6. Self-critique (apple-design: "would this fit another developer's portfolio?")

- **First draft risk:** "a phone that explodes into layers" is generic. Any mobile developer could claim it. **Revision:** every layer is labeled with Gideon's *actual* stack and decisions (Stacked viewmodels, KYC purge, Shorebird), and the screen is a real Payecards screen. Swap in another developer and the content stops being true. That makes it specific to Gideon, not a template.
- **Template check:** this isn't cream/serif/terracotta (the surfaces are cool grey, the serif only appears in italic emphasis), isn't near-black with an acid accent (light theme first, Flutter-family blue), and isn't a hairline broadsheet (soft depth, rounded surfaces).
- **Removed after the critique:** a marquee of company logos (it's padding, and we don't have permission for the logos), a custom cursor follower (it adds nothing that hover states don't already do; the system cursor stays), and a separate "Services" section (the audience is hiring an employee, not buying agency services).
- **Effects budget check:** pointer light and shadow everywhere, plus magnetic primary buttons, card tilt on the work cards only, floating on case-study devices only, and glass on the nav and menu only. There's one 2.5D object and no WebGL. Everything has a reduced-motion state.

---

## 7. Build approach

- **Where:** a new branch `redesign` in `~/Personal/portfolio-website`. The old HTML site stays in git history.
  - Git needs delete permission in that folder for its lock files. I'll ask for it once, when the build starts.
- **Stack:** Next.js 15 (App Router) with strict TypeScript, Tailwind v4 with CSS-variable tokens, `motion`, `lenis`, MDX for case studies, `next/image`, Formspree, Vercel.
- **Images:** the raw PNGs are converted to AVIF/WebP at 1x/2x (about 600–1200px wide) into `public/work/<app>/`. The raw files stay but are never shipped to visitors.
- **Order:** tokens → static, accessible content → case-study routes → motion → pointer → glass → anatomy. Commit after each step.

---

## 8. Still missing (the build uses TODO markers for these and won't invent anything)

| Item | Needed from Gideon |
|---|---|
| Availability line | "Open to contract work"? Full-time? Or hide it. |
| Testimonial titles | David Anigbo, Emmanuel Umeh and Gospel Obi Okwuchukwu (job titles) |
| Gospel's wording | Approve "one-of-a-kind", or send a new line |
| Divine and Chidubem context | The company or project you worked on together, or drop them |
| Certifications | List with verification links, or "none" |
| Booking link | Cal.com / Calendly URL, or none |
| `08_banking` (Business) | Confirm the name and IBAN are dummy dev data, or it stays excluded |
| benjiexpress.com captures | Run the runbook's website section |
| Code excerpts for the anatomy | Approve the snippets I'll draft from your Payecards code before they go public |
| Resume PDF | A version without your phone number, for `/resume` |

Resolved here: the Benji Rider store links (App Store id6740141534, Play `com.benji.rider`) are added to the brief.
