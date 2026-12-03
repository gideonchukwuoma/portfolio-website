# Portfolio Rebuild Brief — Gideon Chukwuoma

> Paste this whole brief into your coding agent (Claude Code or similar) from the root of the `portfolio-website` repo. Fill in every `{{PLACEHOLDER}}` first. If a placeholder is still empty, the agent must stop and ask, not invent anything.

---

## 0. Role and operating rules

You are two people working together: a **senior product designer** who knows Apple's Human Interface Guidelines thoroughly, and a **senior front-end engineer** who ships award-level interactive sites without wrecking performance or accessibility.

Rules that come before everything else in this brief:

1. **Restraint beats spectacle.** This brief lists many effects. They are a *palette*, not a checklist. Each effect must earn its place and has a specific scope (§6). If two effects compete on one element, cut one.
2. **One signature moment.** Spend boldness in one place (the hero → anatomy sequence, §5). Everything around it stays quiet.
3. **Never invent content.** Don't make up projects, metrics, clients, testimonials or dates. Use what's in §2. Where something is missing, render a clearly marked TODO and list it in your final report.
4. **Plan before code.** Do Phase 1 (§12) and present it for approval before writing components.
5. **Use the `apple-design` skill** for both the plan critique and the final audit. Cite its principles whenever you make a design decision.

---

## 1. Objective

Replace the current HTML/CSS template site (last updated 2023) with a fast, accessible, interactive portfolio built in Next.js.

- **Primary audience:** engineering managers and recruiters hiring a **Flutter mobile engineer** (remote; contract or full-time), especially in fintech and payments.
- **Primary action:** email Gideon, or book a 20-minute call if a booking link exists.
- **Secondary audience:** none on the homepage. Eduralabs, Mercor and the Altior partnership (building altiorcrm.com, altiorlogistics.com and more with Altior Essentials) get one line each in About / Now. Altior is not a case study until something ships.

Success means a visitor can answer these three questions within 10 seconds of landing:
1. **Who is this?** A Flutter engineer shipping production fintech apps on Android and iOS.
2. **Is he good?** Real shipped work, a clear role, real outcomes.
3. **How do I reach him?** One obvious action, always within reach.

---

## 2. Content source of truth

Use only this content (taken from Gideon's resume, Dec 2026; the full text is in the Project doc `claude/RESUME.md`). Rewrite it for clarity, but don't add claims.

- **Name:** Gideon Chukwuoma (full name Gideon Chimemerie Chukwuoma, for metadata only). Spell it exactly like that everywhere. The old site misspelled the surname in `<title>`.
- **Positioning line:** "Flutter engineer shipping production Android & iOS apps since 2020 — fintech, payments, delivery and mobility." (Tighten it in Phase 1, but keep it true.)
- **Location:** Enugu, Nigeria. Remote, working in WAT (UTC+1). City only. **Never publish a street address or phone number,** and that includes the downloadable resume PDF (§2 Links).

### Experience timeline
| Company | Role | Dates | Type |
|---|---|---|---|
| Mercor | AI Training Contractor, Software Engineering (Projects Dawn & Odin) | Sep 2026 – Present | Contract, remote |
| Payecards | Mobile Application Developer (Flutter) | May 2025 – Present | Full-time, remote (UK) |
| Teranium | Mobile Application Developer (Flutter); built Green Wheels Rider & Driver | Jun 2024 – Mar 2025 | Full-time, hybrid, Enugu |
| Webxiel | Mobile Application Developer (Flutter) | Feb 2024 – Aug 2024 | Contract, remote |
| BOMACH Group | Mobile Application Developer (Flutter) | Jun 2023 – Jun 2024 | Full-time, on-site, Enugu |
| Chitory | Mobile Application Developer (Flutter) | Nov 2021 – Feb 2022 | Contract, remote |
| Script Route | Flutter Developer (Intern) | Sep 2020 – Mar 2021 | Internship, remote |

"Years shipping" = since 2020. Don't round it up.

### Education
| Institution | Qualification | Dates |
|---|---|---|
| Enugu State University of Science and Technology (ESUT) | BSc (Hons) Computer Science, Second Class Upper Division | Sept 2018 – Nov 2022 |
{{MORE EDUCATION ENTRIES, if any (courses, bootcamps)}}

### Certifications & licenses
Show only real, verifiable credentials. Each needs **name · issuer · issue date · (expiry) · credential ID or verify link**. Never invent one, and never show "in progress" items as earned.
{{CERTIFICATES: list each one with issuer, date and verification URL, or "none, omit the section"}}

### Selected work: 4 case studies, no more
1. **Payecards & Payecards Business (one case study, two apps)**
   - **Payecards (consumer app)** — Flutter, Stacked (MVVM), Firebase, Shorebird. Android & iOS fintech app. Role: Mobile Application Developer since May 2025. Decisions to tell: the KYC capture refactor (retaken ID images are always purged from storage and memory, fixing duplicate and stale-file bugs), MVVM with Stacked, shipping features from finished designs with the backend and design teams, code review. **Screenshots: permitted.** Source: `~/Work/payecards/mobile-app-v3`. Use test accounts only: no real names, balances, card numbers or transaction data.
   - **Payecards Business** — Flutter, Stacked. The business banking companion app. Same role and permission. Source: `~/Work/payecards/payecards_business`.
   - **Excluded:** `~/Work/payecards/payecards-ai-banking` (internal spec and handoff material, not covered by the permission). Don't use anything from it.
2. **Benji platform (BOMACH Group)** — four Flutter apps, **all four must appear**: **Benji** (customer), **Benji Vendor**, **Benji Rider** and **Benji CRM**, shipped to Google Play and the App Store. Gideon built the UI for all four, integrated Monnify payments and Google Maps / Places for errand and delivery booking, built benjiexpress.com, and mentored junior developers. Links: Benji, Benji Vendor and Benji CRM on Google Play; Benji Rider on Google Play (`com.benji.rider`); App Store links: Benji id6480300361, Benji Vendor id6630377050, Benji Rider id6740141534, Benji CRM id6633432930 (apps.apple.com/ng/app/…); benjiexpress.com. Show the four apps as a set (one device per app) so the platform reads as a system. **Visuals:** the App Store screenshots in `public/work/benji/raw/<app>/`. Gideon decided to show them **as published**, with no blurring, because they are already public on the stores. Plus benjiexpress.com captures in `public/work/benji/raw/website/`; the web app belongs in this case study.
3. **Green Wheels: Rider & Driver apps (Teranium, Jul 2024 – Mar 2025)** — a two-sided ride-hailing product for the client Esse, built by Gideon at Teranium. Riders book, schedule or rent rides; drivers accept instant, scheduled and rental requests. Stack: Flutter, GetX, Google Maps / Places / Geocoding, Geolocator, Firebase Cloud Messaging, Paystack, Node.js backend. Scale: about 240 Dart files (rider) and 160 (driver). Repos: github.com/gideonchukwuoma/green-wheels and github.com/gideonchukwuoma/green-wheels-drivers (public). Decisions to tell: two apps sharing one design language and booking model, real-time location and push for ride requests, payments. Visuals: no app screenshots (the backend is retired); use code excerpts, an architecture diagram and the app icons/brand assets from the repos. Don't claim it launched or show usage numbers unless Gideon confirms them.
4. **AlatPayFlutter (open source)** — Flutter SDK on pub.dev for WEMA Bank's AlatPay gateway. A drop-in widget that runs checkout in a WebView, with success/error callbacks, on Android, iOS and web. Link: pub.dev/packages/alatpay_flutter. This is the public proof of payments expertise; show a code snippet.

**More work** (a compact list under the case studies, one line + link each, no case-study pages): Suitess (property rental, GetX, Paystack; GitHub), Wisperia (offline-first quotes app, Riverpod, Isar; Google Play). **Don't show download counts or ratings** unless they're strong.

### Capabilities (grouped lists, no levels)
- **Mobile:** Flutter, Dart, Android & iOS releases (Google Play, App Store)
- **State & architecture:** Stacked (MVVM), BLoC, Riverpod, GetX, GoRouter, modular architecture
- **Integrations:** Firebase, REST & GraphQL, Paystack, Monnify, AlatPay, Google Maps / Places / Geocoding, Isar, Dio
- **Web:** Next.js, React
- **Quality & monitoring:** Sentry, Firebase Analytics, Google Analytics, Microsoft Clarity, code review
- **Team:** mentoring juniors and interns, cross-functional delivery with design and backend

### Testimonials
Use only these quotes, verbatim. Fix spelling/grammar only with the person's approval. Lead with the employer quotes. Show 4 on the homepage (the first four below); the rest may sit behind a "More" control.

1. **David Anigbo**, {{TITLE}}, BOMACH Group: "Very committed, disciplined and experienced developer. You can trust him to keep to his work and deliver on time."
2. **Emmanuel Umeh**, {{TITLE}}, Webxiel: "Very experienced, easy to work with and committed fellow."
3. **Onyekachi Ezekwe**, CEO & Co-founder, Altior Essentials: "The mobile application he built was just what we needed with a very beautiful UI/UX."
4. **Gospel Obi Okwuchukwu**, {{TITLE}}, Teranium: "Working with him was a one of a kind experience." ({{APPROVED WORDING: as written it reads "a one of a kind"; ask Gospel to approve "one-of-a-kind" or give a more specific line}})
5. **Divine Chukwunyem**, Visual Designer: "He is really good when it comes to software development, he delivers on time and if it's something beyond his reach he will try to make you understand the situation." {{CONTEXT: company or project they worked on together}}
6. **Chidubem Adimonye**, Graphic Designer & Frontend Developer: "He delivers on time, he has integrity and his work is unique." {{CONTEXT: company or project they worked on together}}

Never label anyone "Friend". Every testimonial shows name, title and company or project. Company names may link to the company site.

### Links
- Email: **gideon.dart@gmail.com** (until a domain email exists). **Never** use the Payecards work email.
- GitHub: **github.com/gideonchukwuoma** is primary (formerly `egideons`; old `egideons` URLs redirect). Show it in the nav, footer and contact. Gideon also has **github.com/gideon-chukwuoma**. All project repos (Suitess, AlatPayFlutter, Green Wheels) are under `gideonchukwuoma`. Rewrite any `egideons` URL to `gideonchukwuoma`. Never print one handle while linking to another.
- LinkedIn: linkedin.com/in/gideonchukwuoma
- X: x.com/gideonchukwuoma (confirm it's active, otherwise omit)
- Resume: a **web-safe PDF without the phone number**, served at `/resume`.
- Booking link: {{CAL.COM / CALENDLY or omit}}

### Screenshots
- Source apps: Payecards, Payecards Business and Wisperia, captured on the **iOS simulator only** (iPhone 17 Pro Max, 1320×2868) via `docs/SCREENSHOTS_RUNBOOK.md` into `raw/ios/`. Wisperia is done (13 shots). There are no Android captures; on the site, show every app in an iPhone frame. Neither Payecards app is on a public store. The Benji screenshots come from the App Store listings. Green Wheels has no screenshots (its backend is down), so its case study leads with architecture and code.
- Per app: onboarding plus the main app screens, each in light and dark. No auth screens.
- Raw captures at device resolution, from test or demo accounts only. **No real names, balances, card numbers, phone numbers, addresses or live locations.**
- Storage: raw captures in `public/work/<app>/raw/`, framed/processed versions in `public/work/<app>/`. AVIF/WebP, with meaningful alt text for each.
- The hero/anatomy phone uses a Payecards screen.
- **Never use these files on the site** (they stay on disk): `public/work/payecards-business/raw/ios/00_auth_entry.png` (an auth screen) and anything in `raw/android/` (empty, from a dropped Android pass).

### Headshot
`public/images/gideon-headshot.png` (the source is in the repo at `docs/assets/`). Studio portrait: navy double-breasted suit, red paisley tie, clear frames, near-black backdrop.
- Place it in a **dark section** (About), where the backdrop blends in, or use a cleanly cut-out version on light surfaces. Never put the black rectangle on the light surface.
- Crop chest-up. Export AVIF/WebP at 1x/2x.
- The red tie is the strongest color in the photo. Don't add red to the palette to match it; let the photo carry it.

### Content that is banned (all of it was on the old site)
- Skill percentage bars or ratings of any kind
- "Friend" testimonials
- "Contact me and get a discount"
- Graphic design / logo / flyer services
- "Founder and CEO, Edura" as a headline title
- Template projects, the portfolio site itself, or a "GitHub repositories" card counted as portfolio items
- Facebook link
- A 250-option country dropdown in the contact form
- Experience numbers that contradict each other

---

## 3. Reference study: what to take and what to leave

The references are product and brand sites for a restaurant, a snack brand, a drone and a fashion house, plus an agency. **Take their techniques. Don't copy their aesthetic.**

| Reference | Take | Leave |
|---|---|---|
| **NOX (drone)** — demo.uichemy.com/nox-autonomous-lidar-inspection-drone | **The core idea.** A scroll-driven exploded view ("scroll to disassemble") with numbered callouts, technical micro-labels in brackets, spec-sheet stat rows, and a monospace HUD layer. | Point clouds, coordinates and fake telemetry. Anything that pretends to be live data. |
| **DAIBA (couture)** — /daiba-slow-couture | Editorial display type that mixes roman and *italic* words for emphasis; a horizontal drag/scroll gallery; a full-screen index menu; generous whitespace. | Roman numerals and fashion-house cosplay. |
| **Casa Nopal** — /casa-nopal | Photography doing the heavy lifting; short eyebrow labels; a clear Q&A section; one marquee strip. | Restaurant warmth palette, carousels with arrow buttons. |
| **Zoomies** — /zoomies | Confident, punchy short headlines; contrast between sections. | Saturated multi-color palette and playfulness. Wrong register for this audience. |
| **Webxiel** — webxiel.io (Gideon's former employer: borrow nothing recognizable) | Next.js image pipeline; project cards with tag lists; a booking CTA that repeats at decision points; a looping motion background in the hero. | Pricing tiers and agency sales sections. |

Numbered section markers (01, 02…) are allowed **only** where the content really is a sequence, such as the anatomy layers or the steps of a case study. They must not be decoration.

---

## 4. Design principles (Apple, applied to the web)

Filter every decision through Apple's eight principles:

| Principle | What it means on this site |
|---|---|
| **Purpose** | Every section helps someone decide to hire Gideon. A section that doesn't gets cut. |
| **Agency** | Users scroll at their own speed. No scroll-jacking, no forced pinned sections longer than ~150vh, a skip-intro option, the native scrollbar kept, and anchor links that work. |
| **Responsibility** | No tracking beyond privacy-friendly analytics. No dark patterns. The form says exactly what happens on submit. |
| **Familiarity** | Navigation, buttons and links behave like the web. The system cursor is never hidden. |
| **Flexibility** | Equally good with mouse, trackpad, touch and keyboard; at 320px through 2560px; at 200% zoom; with reduced motion, reduced transparency or increased contrast turned on. |
| **Simplicity** | One idea per viewport. Generous whitespace. Progressive disclosure: depth lives in case study pages. |
| **Craft** | Optical alignment, a consistent 4/8px spacing rhythm, consistent radii, tuned easing curves, and no layout shift. |
| **Delight** | One memorable moment (§5) and small responses to the pointer. *Delight is not decoration.* |

---

## 5. Design thesis and signature moment

**Thesis:** *"A mobile engineer whose work you can take apart."* The site treats Gideon's apps the way NOX treats its drone. Visitors see the polished surface first, then scroll to look inside at architecture, decisions and craft.

### Hero (striking and interactive)
- Large editorial headline (display face, one *italic* emphasis word) plus the positioning line, one primary CTA, one secondary CTA ("See the work"), and availability status ("{{AVAILABILITY, e.g. Open to contract work}} · WAT, UTC+1"). Omit it if Gideon isn't open to offers.
- **Hero object:** one realistic phone (2.5D layered render, or a lightweight 3D model; see §6.6) showing a real app screen. It responds to the pointer: subtle parallax tilt (max ±8°), a specular highlight that follows the cursor, and a soft contact shadow that moves opposite the light. When idle, it breathes slowly (scale 1→1.01, about 6s). On touch devices, the tilt comes from scroll position, not the gyroscope.
- Background: a soft, slow ambient gradient field ("holo" light, *not* rainbow) that subtly brightens around the pointer. It must look like light on a surface, not a neon blob.
- The hero must be readable and usable **before** any JS or 3D loads. Static poster first, then enhanced.

### Anatomy (the signature)
- Directly after the hero, scrolling **disassembles** the phone into 3–4 separated layers on the z-axis, each with a bracketed mono label and a short callout:
  `[ 01 — Interface ]` pixel-level UI and motion
  `[ 02 — State ]` Stacked ViewModels, predictable state
  `[ 03 — Services ]` APIs, auth, offline, payments
  `[ 04 — Delivery ]` CI/CD, testing, store releases
  (Adjust the layer names to Gideon's real practice.)
- Pinned for no more than ~150vh. Reduced-motion users see the layers as a static, labeled stack.

That is the only big moment. Every other section uses quiet, consistent motion.

---

## 6. Visual and interaction system

### 6.1 Tokens (the starting point; critique them in Phase 1)
**Color.** One accent, borrowed from Flutter's blue family because it says something true about the work. Light is the primary theme and dark is equally finished. Follow the OS setting; a manual toggle is allowed but optional.

| Role | Light | Dark | Contrast |
|---|---|---|---|
| surface | `#F4F5F7` | `#0E0F12` | — |
| surface-raised | `#FFFFFF` | `#17181C` | — |
| content-primary | `#1D1D1F` | `#F2F2F4` | 15.4:1 / 17.1:1 |
| content-secondary | `#6E6E73` | `#9A9AA2` | 4.65:1 / 6.86:1 |
| accent (text, links, primary button) | `#0060D1` | `#4DA3FF` | 5.36:1 / 7.3:1 |
| on-accent | `#FFFFFF` on `#0060D1` | — | 5.84:1 |

Don't use `#027DFD` (pure Flutter blue) for text on light surfaces: 3.6:1 fails AA. It's fine as a large decorative fill.

**Type.**
- Display: to be proposed in Phase 1 (e.g. "Instrument Serif" for italic accents + "Geist" for roman), with the reason it fits Gideon. Use it only for headlines.
- Body/UI: `Inter` or `Geist`, 17px base on mobile, 18px on desktop, 1.5 line height.
- Utility: `Geist Mono` / `JetBrains Mono` for bracket labels, stats and the HUD layer, 12–13px uppercase with +4% tracking.
- Fluid scale with `clamp()`. Hero headline between about 44px (mobile) and 112px (desktop), tight tracking.
- Self-host with `next/font`. No layout shift.

**Shape and space.** 8px grid. Radii: 12 (controls), 20 (cards), 32 (hero surfaces). Max content width about 1200px, and text measure 60–72 characters.

### 6.2 Smooth scrolling
- `lenis` with light inertia (`lerp ≈ 0.1`). Disable it fully under `prefers-reduced-motion` and on touch devices, where native momentum is better.
- Keep the native scrollbar, keyboard scrolling (Space, PgDn, arrows), anchor links with offset for the fixed nav, and browser find (Ctrl/Cmd+F).
- Drive scroll-linked animation from one source (Lenis + Motion `useScroll`, or GSAP ScrollTrigger; pick one, not both).

### 6.3 Pointer interactivity ("the whole site responds to the mouse")
"Interactive everywhere" means **every surface responds to the pointer a little**. It does not mean everything moves a lot.

- **Light-source model:** the pointer is a soft light. A CSS custom property (`--mx`, `--my`) on `:root`, updated in one `requestAnimationFrame` loop, drives:
  - a specular highlight / radial sheen on raised cards (`radial-gradient` at the pointer position)
  - **dynamic shadows** that offset *away* from the pointer (max 12px) on cards and the hero object. This is the "mouse shadowing."
- **Magnetic primary buttons:** pull up to 6px toward the pointer within a 60px radius, spring back on leave.
- **Card tilt:** up to ±4° on project cards only.
- **Cursor:** keep the system cursor. An optional follower ring (24px, glass, `mix-blend-mode` off) may *add* context labels such as "View" or "Drag" over specific targets. Never hide the real cursor. Disable the follower on touch and under reduced motion.
- Every pointer effect also needs `:focus-visible` parity: keyboard focus shows the same highlight state.
- Performance: no layout reads inside move handlers, and only `transform`/`opacity`/custom properties change. Throttle to rAF. Pause when the tab is hidden or the element is off-screen (IntersectionObserver).

### 6.4 Scroll neumorphism (scoped carefully)
Classic neumorphism fails contrast and makes buttons hard to see. Use it as **depth that changes with scroll**, never as a component style:
- Large surfaces (case-study cards, stat tiles) *rise out of* the page surface as they enter the viewport: the shadow pair (light top-left, dark bottom-right) interpolates from 0 to its full value over the entry range, plus a 2–4px lift.
- Only on `surface`-colored panels in the **light** theme. In dark theme, swap to a subtle inner border plus a lift.
- **Never** on buttons, inputs or anything whose edge only shadow defines. Interactive controls always have a visible fill or a 1px border with ≥3:1 contrast against the background.

### 6.5 Glass (Liquid Glass–style), on the floating layer only
Following Apple's rule, glass belongs to the **functional layer that floats above content**, never to content itself.
- Allowed: the top nav bar (pill, condensing on scroll), the full-screen index menu, the cursor follower, the floating "Contact" button on mobile, toasts, and modal sheets.
- Recipe: `backdrop-filter: blur(20px) saturate(160%)`, a translucent tint (light about `rgba(255,255,255,0.6)`, dark about `rgba(23,24,28,0.55)`), a 1px inner highlight border, and a faint specular edge that follows the pointer.
- Text on glass must still meet 4.5:1 against the *worst-case* content behind it. Add a tint or scrim if needed.
- `prefers-reduced-transparency` (with `@supports` fallback) gives solid surfaces.
- Not allowed: glass project cards, glass text blocks, or stacked glass on glass.

### 6.6 3D: minimal
- **One** 3D or 2.5D subject: the hero/anatomy phone. Nothing else is 3D.
- Prefer **layered 2.5D** (real screenshots on stacked planes with CSS `perspective` + `translateZ`). It's sharper, lighter and easier to make accessible.
- Use `@react-three/fiber` + `drei` with a compressed GLB (Draco/Meshopt, < 400KB, baked lighting) **only if** the 2.5D version can't sell the disassembly. Dynamic-import it after first paint, show a static poster image until ready, and never block LCP.

### 6.7 Modern realism
Realism comes from **light and material**, not textures: soft multi-layer shadows (ambient + key), subtle surface grain (2–3% noise, optional), true device frames, real screenshots, real photography. No stock imagery, no fake UI and no AI-generated "screens."

### 6.8 Floating screenshots (case studies)
Every phone/device screenshot in the **Selected work cards and the case-study pages** gets a minimal, continuous up-down float:
- Amplitude **4–6px** on the y-axis only. No rotation, no scale. Period **5–7s**, `ease-in-out`, infinite, alternating.
- Phase-offset each device in a group (e.g. 0s, 1.2s, 2.4s, 3.6s across the four Benji apps) so they never bob in unison.
- The contact shadow under each device moves with it: it tightens and darkens slightly at the bottom of the float and softens at the top. That's what makes it read as real objects, not sliding images.
- Pure CSS `@keyframes` on `transform: translate3d()`. Paused (`animation-play-state: paused`) when off-screen via IntersectionObserver, and when the tab is hidden.
- **Off under `prefers-reduced-motion`**: devices sit still.
- Pointer tilt (§6.3) and float combine on cards: float on an inner wrapper, tilt on the outer one, so they never fight over the same transform.
- **Not** applied to the hero phone (it already breathes, §5) or to anything on the homepage outside the work cards. Floating is the case studies' motion signature, not the whole site's.

### 6.9 Motion language
- Easing: `cubic-bezier(0.22, 1, 0.36, 1)` for entries; springs (stiffness ~170, damping ~22) for pointer responses.
- Durations: 150–250ms for micro interactions, 400–700ms for section reveals. Stagger children 40–60ms.
- Reveals: fade + 12–24px rise, **once**. Don't re-animate on every scroll pass.
- Motion is never the only carrier of meaning. Under reduced motion, all content is present and static, crossfades replace movement, and parallax, tilt, magnetic pull and Lenis are all off.

---

## 7. Information architecture

**Single-page home + case study routes.**

1. **Nav** (glass pill): name/wordmark · Work · Experience · About · Contact · primary CTA. Keep it to 4 links; Education, Skills, Certifications and Projects are reached by scrolling or from the full-screen index menu. On mobile, a full-screen index menu.
2. **Hero** (§5)
3. **Anatomy**: the signature scroll sequence (§5)
4. **Selected work**: 3–4 large case-study cards with real visuals, role, stack tags and a one-line outcome. Each links to `/work/[slug]`.
5. **Proof strip**: real numbers only (years shipping, apps in production, store ratings/downloads *if real*) in a mono stat row, plus logos of companies and clients *with permission*.
6. **Experience timeline**: a vertical timeline, newest first: role, company (linked), dates, employment type, one line of impact, and the related case study linked where one exists (Payecards → case study 1, BOMACH → Benji, Teranium → Green Wheels). The line fills in with scroll progress (a thin accent rule growing down the spine); each entry reveals once. Reduced motion: a static line.
7. **Education**: the same timeline component, so it looks consistent. With only one entry, render it as a single card in the timeline style rather than a lonely one-dot "timeline".
8. **Skills**: grouped lists (§2 Capabilities). No bars, no percentages, no logo walls of every tool. Optionally show which case study used each skill (hover or focus reveals the link).
9. **Certifications & licenses**: a compact grid of credential cards (issuer mark, name, date, "Verify ↗" link). **Omit the whole section** if §2 lists none. An empty or padded section is worse than none.
10. **Projects**: the "More work" list from §2 (Suitess, Wisperia), one row each with stack tags and links. Separate from the 4 case studies; no case-study pages.
11. **About / Now**: a short human paragraph, headshot, what he's focused on now, and the Eduralabs mention.
12. **Testimonials**: only if real (§2). Otherwise omit.
13. **Contact**: a large closing statement, email (copy-to-clipboard + mailto), booking link, and a short form (name, email, message) through Formspree (already in use on the old site) with inline validation, a success state in the page (no alerts) and spam protection (honeypot).
14. **Footer**: links, resume, a "Built by Gideon with Next.js" line, and the year.

**Case study page `/work/[slug]`** (MDX): hero visual → summary → problem → role → stack → 2–3 decisions with visuals → outcome → next project. Shared layout, same tokens.

**Also:** a custom 404, and `/resume` redirecting to the PDF.

---

## 8. Tech stack

- **Next.js (App Router) + TypeScript (strict)**, deployed on **Vercel**
- **Tailwind CSS**, with tokens as CSS variables (light/dark) mapped into the Tailwind theme
- **Motion** (`motion/react`) for component animation; **Lenis** for smooth scroll
- 3D only if needed: `@react-three/fiber` + `@react-three/drei`, dynamically imported
- **MDX** for case studies; `next/image` (AVIF/WebP, sized, priority on the LCP image only); `next/font`
- Contact form: Formspree (existing account)
- Analytics: Vercel Analytics or Plausible (privacy-friendly, no cookie banner needed)
- Lint/format: ESLint + Prettier. Add Playwright smoke tests for nav, form validation, reduced-motion rendering and the case-study routes.

Structure:
```
app/(site)/page.tsx, app/work/[slug]/page.tsx, app/not-found.tsx
components/{hero,anatomy,work,nav,contact,ui}/
lib/{pointer.ts (single rAF pointer store), motion.ts (easings, variants), a11y.ts (media-query hooks)}
content/work/*.mdx
styles/tokens.css
```
Put all pointer and motion behavior behind hooks that respect `prefers-reduced-motion`, `prefers-reduced-transparency`, `prefers-contrast` and `(pointer: coarse)`.

---

## 9. Accessibility (non-negotiable; failures block launch)

- WCAG 2.2 AA throughout: 4.5:1 for body text, 3:1 for large text, UI component borders and focus rings.
- Full keyboard path: skip-to-content link, logical tab order, a visible 2px `:focus-visible` ring in the accent with offset, Escape closes menus, and focus is trapped in the open menu and restored on close.
- Semantic landmarks (`header`, `nav`, `main`, `section` with headings, `footer`), one `h1`, and heading levels in order.
- Every image has meaningful alt text (decorative ones get `alt=""`). Icon-only buttons have labels. The 3D canvas has an `aria-label` and a text equivalent.
- Hit targets of at least 44×44px on touch.
- Survives 200% zoom and 320px width without horizontal scroll.
- Reduced motion, reduced transparency and increased contrast each have a designed state (not just "effects off": the layout must still look intentional).

---

## 10. Performance budgets

Many visitors will be on mid-range Android over 4G. Budget for that.

- Lighthouse mobile: Performance ≥ 90, Accessibility 100, Best Practices ≥ 95, SEO 100
- LCP < 2.0s, CLS < 0.05, INP < 200ms (throttled mobile)
- Initial JS ≤ 170KB gzipped on the home route (3D excluded, lazy-loaded)
- Hero poster image ≤ 120KB. No autoplay video above the fold unless ≤ 1.5MB, muted, with a poster and paused under reduced motion.
- Animations hold 60fps. Animate only `transform`/`opacity`. Use `will-change` sparingly and remove it after animating.

---

## 11. SEO and sharing

- Title: `Gideon Chukwuoma — Flutter & Mobile Engineer` (edit to match the positioning line). Write unique titles and descriptions per case study.
- Open Graph and Twitter cards with a designed 1200×630 OG image (static, or generated with `next/og`).
- JSON-LD `Person` schema (name, jobTitle, url, sameAs links).
- `sitemap.xml`, `robots.txt`, canonical URLs, a favicon set and `manifest`.
- Launch on `gideonchukwuoma.vercel.app` (replacing the old site). When a domain is bought (e.g. gideonchukwuoma.com), attach it in Vercel, set it as canonical, and redirect the vercel.app URL.

---

## 12. Process and deliverables

**Phase 1: Plan (no code yet). Present it and wait for approval.**
1. Restate the audience, primary action and thesis in one sentence each.
2. Final token table (color with contrast figures, type scale, spacing, radii, shadows, glass recipe).
3. ASCII wireframes of the home page at 390px and 1440px, plus one case-study page.
4. Storyboard of the hero → anatomy sequence: what moves at 0%, 25%, 50%, 75% and 100% scroll progress, plus the reduced-motion version.
5. **Self-critique with the `apple-design` skill:** *"Would this same plan fit a different developer's portfolio?"* If yes, it's a template: revise it and say what changed. Also check it against the three dominant generated looks (cream + serif + terracotta; near-black + acid accent; hairline broadsheet). Avoid them unless there's a reason specific to Gideon.
6. List of missing content and assets.

**Phase 2: Build.** In this order: tokens → layout and content (static, fully accessible) → case-study routes → motion → pointer effects → glass → anatomy sequence → 3D (only if needed). Commit at each step with clear messages.

**Phase 3: Audit.**
- Run an `apple-design` review of the built site (all five lenses) and fix every Critical and High finding.
- Run Lighthouse (mobile) and axe. Test keyboard-only and with a screen reader (VoiceOver), and toggle reduced motion, reduced transparency and increased contrast. Test at 320, 390, 768, 1024, 1440 and 2560px.
- Report the scores, what was fixed, what's left, and every remaining TODO placeholder.

**Phase 4: Ship.** Deploy a Vercel preview, attach the domain, and set the old-URL redirect.

---

## 13. Acceptance checklist

- [ ] Name spelled correctly everywhere. No street address, no phone number.
- [ ] None of the banned content in §2 remains.
- [ ] A first-time visitor can answer who / is he good / how to reach him within 10 seconds.
- [ ] Hero is usable and readable before JS. The signature sequence works and has a reduced-motion version.
- [ ] Pointer effects: light/shadow model, magnetic CTAs, card tilt. All disabled on touch and under reduced motion, with keyboard focus parity.
- [ ] Glass only on the floating layer, with a reduced-transparency fallback.
- [ ] Neumorphic depth only on large surfaces. Every control has a visible edge at ≥3:1.
- [ ] At most one 3D subject, lazy-loaded, with a static poster.
- [ ] Lighthouse and Web Vitals budgets met. axe reports zero violations.
- [ ] Light and dark both finished. 320px through 2560px clean.
- [ ] Each case study page is complete, with no invented claims.
- [ ] Case-study screenshots float (4–6px, 5–7s, phase-offset, shadow follows) and stop under reduced motion and off-screen.
- [ ] Experience and Education use one timeline component. Skills, Certifications & licenses and Projects sections are present, or Certifications is omitted because there are none.
- [ ] Contact form works end to end, with an inline success/error state.
