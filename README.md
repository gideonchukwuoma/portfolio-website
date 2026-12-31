# Gideon Chukwuoma — Portfolio

Personal portfolio of Gideon Chukwuoma, Senior Mobile Engineer (Flutter) for Android and iOS.

> The previous HTML/CSS site (2023) lives on the `master` branch. This `redesign` branch is the rebuild.

## Portfolio features

- The hero introduces Gideon as a Senior Mobile Engineer (Flutter) over a starfield and a rotating dotted Earth. Its headline types itself out (“I turn ideas into production-ready …”) and then cycles the last words through delivery, payment, fintech, mobility, crypto and offline-first apps. Screen readers get one static sentence, reduced motion shows it still, and the copy lives in `profile.hero`. Social previews keep “Production mobile apps you can *take apart*.” The hero shows “Remote, worldwide.” beneath the calls to action, and its backdrop fades into the anatomy section. The globe’s land data comes from [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) and remains still with reduced motion. Its Payecards anatomy section uses scroll to separate Interface, State, Services, and Delivery. Mobile shows the complete interface screenshot and stacked diagrams. The hero’s **See the work** link eases into a slow scroll to Selected Work and jumps there immediately with reduced motion.
- Selected Work has six case studies covering Payecards, Benji, Green Wheels, AlatPayFlutter, Wisperia, and stack_chime. A faint grid runs from Selected Work through More Work and fades before About. Separate, soft grid fades sit behind Testimonials and in the footer. About and Contact keep clear backgrounds. Featured device covers fan into place as visitors scroll. The three projects with approved screenshot sets have keyboard-scrollable 3D galleries in Selected Work and on their case-study pages. The full-width Wisperia card shows three app screens and links to its offline-first architecture write-up, which includes more screenshots, along with its Google Play listing and public GitHub repository.
- Case studies ease into view and open at the top. Browser Back and Forward restore each history entry's scroll position, and **All work** returns to Selected Work.
- Skills uses a responsive bento layout. Expand a mapped skill to see and open the projects that use it. The Team group covers management, leadership, collaboration and mutual support, adaptability, time management and coordination, conflict resolution and feedback, and mentoring. More Work lists ten open-source Flutter packages published under [eduralabs.com](https://pub.dev/publishers/eduralabs.com/packages) (stack_chime, hidden_amount, busy_button, status_steps, day_groups, receipt_snap, digit_roll, live_pages, away_lock, and exit_guard) and Suitess in expandable cards with layered illustrations. Each package card names its publisher. Experience and Education use responsive timeline panels that rise into view as the scroll spine fills, About pairs a wide monochrome portrait with a centered name and role. The portrait shows the upper torso and fades into the dark background. As visitors scroll, the portrait and the two lines of the name move at different rates. Testimonials form a swipeable print stack with previous and next controls and an all-quotes gallery with text export. The gallery scales up on open and down on close when motion is enabled.
- The navbar lifts and scales as visitors scroll away from the top and settles as they return. Its labels roll letter by letter on hover or keyboard focus. The site has a circular theme reveal, a back-to-top control with a scroll-progress ring and hand cursor on hover, and desktop pointer effects. A floating “Buy me a drink” button (bottom right, after the first screen; icon-only on phones, beside the mobile “Email me” pill) opens a glass support popup with crypto (USDT on TRON and BTC, with QR codes rendered at build time), PayPal (email with copy and a link to PayPal’s Send page) and bank transfer by email. Options live in `site/content/support.ts`; any still marked `TODO:` stay hidden in production. Buttons, button-style links, and disclosure controls send a short haptic pulse on devices and browsers that support web vibration. The portfolio opens directly on every screen size.
- The logo is a squared “G” drawn like the site’s mono brackets, white on the accent blue `#0060D1`. `site/app/icon.svg` is the master; `favicon.ico` (16/32/48), `apple-icon.png` (180) and `public/icons/` (192, 512, maskable 512) are exported from it.
- The raised contact panel tilts on desktop hover and keeps the Formspree form usable without JavaScript. A tall, heavy outlined footer wordmark sits above the links and copyright. A second outline adds depth, the letters tilt into place as visitors scroll, and their lower edges fade into the background. The footer includes GitHub, LinkedIn, email, [Google Developer Profile](https://me.developers.google.com/u/gideonchukwuoma), and [Instagram](https://www.instagram.com/gideon.chukwuoma/). App store and package links are on their case-study pages or More Work cards. WhatsApp is excluded to keep the phone number private.

## Stack

Next.js (App Router) · TypeScript (strict) · Tailwind CSS v4 · Motion · Lenis · MDX · Formspree · Vercel

## Repository layout

| Path | What it is |
|---|---|
| `site/` | The Next.js app. **Set Vercel's Root Directory to `site`.** |
| `site/content/` | All copy: profile, experience, education, skills, projects, testimonials, anatomy layers, and case studies (`content/work/*.mdx`). |
| `site/styles/tokens.css` | Design tokens (colors, type, spacing, motion) for light and dark themes. |
| `site/public/work/` | Processed screenshots (AVIF/WebP, 480/960px) and `manifest.json`. |
| `tools/` | Image pipeline (`process-images.mjs`) and contrast checker (`contrast.mjs`). |
| `assets-raw/` | Raw screenshots and headshot source. **Git-ignored**; never served. |
| `docs/` | Redesign brief, approved plan, screenshot runbook, team notes. |

## Develop

```bash
cd site
npm ci
npm run dev        # http://localhost:3000
npm run build      # production build and generated route types
npm run typecheck
npm run lint
```

## Verify navigation

From `site/`, start the production build with `npm run start -- --port 3100`. In a second terminal, install Playwright Chromium with `npx playwright install chromium` and run `node tests/scroll.mjs`. The check covers case-study entry, Back, Forward, and the All work anchor at desktop and mobile widths. Use `TEST_BASE_URL` for a different server or `CHROME_PATH` for an existing compatible Chromium executable.

A local mobile Lighthouse run (Dec 4, before the intro was removed from tablets and desktops) scored 80–88 for performance and 100 for accessibility. The hero heading was the largest contentful paint at about 3.8 s.

## Update screenshots

1. Put raw PNGs in `assets-raw/work/<app>/raw/ios/` (see `docs/SCREENSHOTS_RUNBOOK.md`).
2. `cd tools && npm install && node process-images.mjs` (only changed files are rebuilt; `--force` rebuilds all).
3. Reference them from `site/content/` as `{ app, id, darkId?, alt }`.

## Contributing

Update this README with every portfolio change in the same commit. Document what changed and any updates to how to run, verify, or deploy the site.

## Content rules

- Never invent metrics, clients, dates or testimonials. Unknown values use `TODO:`; the site hides them in production.
- Code snippets from employer codebases stay `approved: false` (hidden in production) until approved.

## Environment and deployment

`site/.env.production` holds public values: `NEXT_PUBLIC_FORMSPREE_ID` (contact form) and `NEXT_PUBLIC_SITE_URL`.

The canonical URL defaults to `https://gideonchukwuoma.com`. The app prerenders the share image and generates the sitemap and robots metadata from the site URL. The resume link appears when `site/public/resume.pdf` exists. Use a public copy with the phone number removed.

Search engines read one hero heading: the h1 is a single, visually hidden sentence inside `TypewriterHeadline`, and the animated copy beside it is `aria-hidden`. The layout adds Person structured data (name, job title, photo, links) for Google.

Set Vercel's Root Directory to `site` and use Node.js 22. Verify the `redesign` preview, including the case-study routes, native contact form, and social metadata, before merging into `master`. The legacy `master` branch needs the redesign merge to supply the `site/` build directory.

### Covers

The website share image uses a light background and the same mobile-engineering positioning as the portfolio. Run `node tools/make-covers.mjs <output-directory>` from the repo root to generate the dark LinkedIn, Facebook, X, YouTube, and generic covers. All covers use `gideonchukwuoma.com`.
