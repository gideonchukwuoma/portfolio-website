# Gideon Chukwuoma — Portfolio

Personal portfolio of Gideon Chukwuoma, Mobile Engineer (Flutter) for Android and iOS.

> The previous HTML/CSS site (2023) lives on the `master` branch. This `redesign` branch is the rebuild.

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
npm run build      # production build (must pass with zero type errors)
```

## Update screenshots
1. Put raw PNGs in `assets-raw/work/<app>/raw/ios/` (see `docs/SCREENSHOTS_RUNBOOK.md`).
2. `cd tools && npm install && node process-images.mjs` (only changed files are rebuilt; `--force` rebuilds all).
3. Reference them from `site/content/` as `{ app, id, darkId?, alt }`.

## Content rules
- Never invent metrics, clients, dates or testimonials. Unknown values use `TODO:`; the site hides them in production.
- Code snippets from employer codebases stay `approved: false` (hidden in production) until approved.

## Environment
`site/.env.production` holds public values: `NEXT_PUBLIC_FORMSPREE_ID` (contact form) and `NEXT_PUBLIC_SITE_URL`.

The canonical URL defaults to `https://gideonchukwuoma.com`. Preview `redesign` on Vercel before merging into `master`. The resume link appears when `site/public/resume.pdf` exists.
