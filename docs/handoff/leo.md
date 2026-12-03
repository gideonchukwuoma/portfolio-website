# Leo: handoff (phase A, foundation)

## State
- `cd site && npm run build` passes, with zero TS errors and `eslint .` clean. Next 16.5 (Turbopack), React 19.3, Tailwind 4.3, motion 14, lenis 1.3, @next/mdx.
- John's content and Anita's `tokens.css`, images and headshot are all wired in. No fixtures remain (`lib/content.ts` is the single import point).
- `app/globals.css` imports `../styles/tokens.css` and maps it with `@theme inline`. My temporary fallback tokens and float CSS are **deleted**; Anita's `.float`/`.float-shadow` are live.
- Test scripts are in `site/tests/` (Chromium at `/opt/pw-browsers/...`; the Playwright CDN is blocked here):
  `shots.mjs`, `anatomy-shots.mjs`, `axe.mjs`, `checks.mjs` (JS weight, menu focus, skip link) and `form.mjs`. Run them against `next start -p 3100`.

## Verified
- axe (wcag2a/aa, 21, 22aa and best-practice): **0 violations** on `/` light 1440, dark 1440 and light 390, and on `/work/payecards`, with motion on and with motion reduced.
- Keyboard: the skip link is the first tab stop. The mobile menu (`<dialog>` showModal) traps focus, closes on Escape and returns focus to "Menu".
- Production HTML contains no `TODO` text and no unapproved code. `approved:false` `<Code>` renders only in dev, with a "Dev only · pending approval" badge.
- Contact form (with `NEXT_PUBLIC_FORMSPREE_ID` set): inline errors, focus moves to the first invalid field, and an inline success state appears. The honeypot is `_gotcha`. The form is hidden when the env var is unset.
- JS on `/`: ~156KB gzipped, executed, against the 170KB budget. The raw total of 195KB includes Next's 39KB `noModule` polyfill chunk, which modern browsers don't run. Lenis is lazy-imported.

## Decisions Max should know
- **Anatomy:** pinned only at ≥1024px with a fine pointer and motion allowed, for exactly 150vh (`.anat-track` is 250vh with a 100vh sticky inner). Motion's `useScroll` writes one CSS var, `--p`, and all the 3D is CSS. No JS, touch, small screens and reduced motion all get the static labelled stack. The anatomy phone is a second render of the hero shot; the hero itself does not morph into it.
- **Imageless work cards** pull their visual from John's MDX at build time (`lib/caseStudyExtras.ts`). AlatPay uses the first `approved={true}` `<Code>` block, trimmed to 10 lines. Green Wheels uses the numbered flow list, rendered as actor + action steps. Unapproved code never reaches the homepage.
- **"Next case study"** comes from `caseStudies` order and wraps around.
- **Testimonials:** a TODO `title` hides the title line (the card stays). The `todo` notes show in dev only. Gospel's card renders today. Treat it as a launch blocker if you agree.
- `/resume` is a 307 redirect to `/resume.pdf`, which doesn't exist yet.
- **Theme:** follows the OS by default. The toggle cycles system → light → dark, sets `data-theme` on `<html>`, uses localStorage wrapped in try/catch, and an inline pre-paint script prevents a flash. **Known gap:** `<Phone theme="auto">` swaps to `darkId` via `<picture media="(prefers-color-scheme: dark)">`, so a *manual* dark toggle on a light OS still shows the light screenshots. SPEC §8 offers two alternatives; I'll pick one in phase B.

## Needs from John
1. The anatomy section heading is mine: "Inside a *Payecards* screen." Please supply the real one (and an emphasis word), ideally as an export in `anatomy.ts`. The Selected-work intro line ("Four projects, from production fintech to an open-source payments SDK.") and the contact intro line are also mine. Replace them if you like.
2. `Project.image` has no alt text. I use `"<name> app screen"`. Please add an `imageAlt` (needs a type change, so coordinate with Max).
3. `/work/payecards` shows the cover phones and then the same two screens again in the MDX's first `<ShotRow>`. Consider dropping that first row.

## Needs from Anita
1. `benji-crm/01` isn't processed yet; the card shows a labelled placeholder.
2. Chips: `content-2` on `accent-soft` over **`surface`** measures 4.32:1 (axe fail). I composite `accent-soft` over `surface-raised` (your 4.71 figure). Please confirm, or give a chip token.
3. SPEC.md landed after my build. A detailed SPEC alignment pass (device frame details, card and timeline specifics) is my next step.

## Needs from Max or Gideon
- **Privacy check:** `payecards-business/07_my_users` (used in the Payecards case study) shows a test user's **phone number and email** ("John Doe"). The brief bans phone numbers in screenshots, even dummy-looking ones. Confirm it's dummy data or drop the shot (that's John's MDX).
- Set `NEXT_PUBLIC_FORMSPREE_ID` and `NEXT_PUBLIC_SITE_URL` in Vercel (`.env.example` lists both). Add `public/resume.pdf` (with no phone number).
- OG image: the metadata picks up `public/images/og.png` automatically once it exists.

## Not done yet (phase B)
- SPEC.md pixel pass. The hero → anatomy morph (currently two phones). `next/og` image, favicon set and manifest. Playwright smoke tests in `@playwright/test` form. Lighthouse run. Analytics.
