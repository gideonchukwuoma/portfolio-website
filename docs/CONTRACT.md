# Team Contract — Gideon Chukwuoma Portfolio Rebuild

**Lead / reviewer:** Max. **Final approver:** Gideon (the human owner).
**Agents:** John (content and planning), Anita (design system and images), Leo (code).

Read these first, in order: `docs/REDESIGN_BRIEF.md` (the source of truth), `docs/PHASE1_PLAN.md` (approved plan: tokens, wireframes, storyboard), `docs/RESUME.md`.

## Hard rules for everyone
1. **Never invent content.** No made-up metrics, clients, dates, titles, testimonials, certificates, or download counts. When something is missing, use the literal string `TODO:` followed by what's missing (e.g. `title: "TODO: David Anigbo's job title"`). The UI hides or flags TODO values (Leo).
2. **Stay inside your own files.** Never edit a file another agent owns. If you need a change in someone else's file, write it in `docs/handoff/<your-name>.md` and Max will route it.
3. **No network calls at runtime.** Fonts come from npm packages (`geist`, `@fontsource/instrument-serif`), not Google Fonts CDN calls at build time.
4. **Never ship raw PNGs.** `assets-raw/` is input only and is never served.
5. **Excluded images.** Never use: Payecards `01_onboarding_6` (auth), anything named `auth_entry`, Payecards Business `08_banking` (shows an IBAN), or the "Payecards Business Dark N" onboarding set. None of these are in `assets-raw/`. Keep it that way.
6. **Proprietary code.** Payecards code is the employer's. Case studies and the anatomy may only show **short, simplified, illustrative** snippets that show the *shape* of the architecture, marked in data as `approved: false` until Gideon approves them. Never include endpoints, keys, real class internals beyond the facts below, or anything copied verbatim at length.

## Facts about Payecards code (verified by Max from the repo; safe to describe at this level)
- MVVM with **Stacked**: views + ViewModels, with services resolved from a `locator` (DI). The HomeViewModel depends on ~9 services (wallets, user account, dashboard, transactions, cards, quick transfer, navigation, localization).
- The Home dashboard loads **~11 independent requests in parallel** with `Future.wait` inside Stacked's `runBusyFuture` (account, balance, wallets, cards, crypto balance, cashflow sums, transaction history, notifications, friends), so a single loading state covers them all.
- **Push-driven quiet refresh:** a Firebase Messaging data-refresh stream triggers `refreshQuietly()` (refetch without a loading shimmer) when a push arrives or the app resumes.
- **KYC capture fix (Gideon's work):** captured ID images are stored through a `SecureCapturedMediaStore`. On retake/reset, the ViewModel removes the KYC keys from persisted prefs, **deletes the stored media files** (`deleteMany`), nulls the in-memory file references and flags, and notifies listeners. This fixed duplicate images and stale files.
- **Delivery:** the app ships to the App Store and Play via Flutter, with **Shorebird** for over-the-air code-push patches.
- Payecards Business: a separate Flutter app (same Stacked architecture) with a gold brand. Its features include a payment gateway (card acquiring, orders, payment links, customers, reports, wallets), payroll management, team users/roles, and business banking.

## Workspace layout & ownership
```
/home/claude/portfolio/
  docs/                      Max (John may add docs/content-notes.md)
  assets-raw/                read-only input (raw PNG screenshots + gideon-headshot.png)
  site/                      the Next.js app
    content/                 JOHN owns everything in here
    styles/tokens.css        ANITA owns
    public/work/**           ANITA owns (processed images + manifest)
    public/images/**         ANITA owns (headshot crops, og image)
    docs-design/SPEC.md      ANITA owns (component visual spec for Leo)
    everything else          LEO owns (app/, components/, lib/, config, package.json)
```
Leo creates `site/` with the scaffold. John and Anita may create their own folders inside `site/` before Leo's scaffold exists; Leo must not delete or overwrite them.

## Data contracts (TypeScript, in `site/content/`, owner John)
All files export typed constants. The types live in `site/content/types.ts` (owner: John, written exactly as below so Leo can code against it today).

```ts
// site/content/types.ts
export type Todo = `TODO:${string}`;
export type Link = { label: string; href: string };

export type Profile = {
  name: string; fullName: string;
  headline: { before: string; emphasis: string; after: string }; // emphasis = the italic serif word(s)
  positioning: string;            // one sentence under the H1
  eyebrow: string;                // mono label above H1
  location: string;               // "Enugu, Nigeria"
  timezone: string;               // "WAT (UTC+1)"
  availability: string | Todo;    // hero status line; hide if Todo
  email: string;
  bookingUrl: string | null;
  resumeHref: string;             // "/resume"
  socials: Link[];                // GitHub, LinkedIn, X
  about: string[];                // paragraphs
  now: { label: string; text: string }[];
};

export type Experience = {
  company: string; companyUrl?: string;
  role: string; start: string; end: string | "Present"; // "2025-05"
  type: string;                   // "Full-time · Remote (UK)"
  impact: string;                 // one line
  caseStudy?: string;             // slug
};

export type Education = { institution: string; qualification: string; start: string; end: string; note?: string };
export type SkillGroup = { group: string; items: string[] };
export type Certification = { name: string; issuer: string; issued: string; expires?: string; verifyUrl: string };
export type Project = { name: string; summary: string; stack: string[]; links: Link[]; image?: string };
export type Testimonial = { name: string; title: string | Todo; company?: string; companyUrl?: string; quote: string; featured: boolean; todo?: string };
export type Proof = { value: string; label: string };

export type Shot = {                // refers to an image processed by Anita
  app: "payecards" | "payecards-business" | "wisperia" | "benji" | "benji-vendor" | "benji-rider" | "benji-crm";
  id: string;                       // raw filename without .png, e.g. "02_home"
  darkId?: string;                  // e.g. "02_home_dark"
  alt: string;
};

export type CaseStudyMeta = {
  slug: "payecards" | "benji" | "green-wheels" | "alatpay-flutter";
  title: string;
  headline: { before: string; emphasis: string; after: string };
  summary: string;                // one line for the card
  period: string; role: string; client?: string;
  stack: string[]; platforms: string[];
  links: Link[];
  cover: Shot[];                  // devices shown on the homepage card (1–4)
  order: number;
};

export type AnatomyLayer = { n: "01" | "02" | "03" | "04"; label: string; title: string; body: string; snippet?: { lang: string; code: string; approved: boolean } };
```
Files: `profile.ts`, `experience.ts`, `education.ts`, `skills.ts`, `certifications.ts` (an **empty array** unless real ones exist), `projects.ts`, `testimonials.ts`, `proof.ts`, `anatomy.ts`, `work/index.ts` (exports `caseStudies: CaseStudyMeta[]`), and `work/<slug>.mdx` (the case-study body; it may use the components `<Shot app id darkId? alt />`, `<ShotRow>`, `<Code lang approved>`, `<Callout>`, and `<Step n="01" title="…">`, which Leo implements).

## Image contract (owner Anita)
- Input: `assets-raw/work/<app>/raw/ios/*.png` for payecards, payecards-business and wisperia; `assets-raw/work/benji/raw/<benji|benji-vendor|benji-rider|benji-crm>/*.png` for Benji.
- Output: `site/public/work/<app>/<id>-<w>.avif` and `.webp` for w ∈ {480, 960}, where `<app>` is one of the `Shot.app` values (flatten Benji into `benji`, `benji-vendor`, `benji-rider`, `benji-crm`).
- Manifest: `site/public/work/manifest.json` → `{ "<app>/<id>": { "w": originalWidth, "h": originalHeight, "aspect": h/w, "dominant": "#hex", "variants": [480, 960] } }`. Leo's `<Shot>` reads this at build time (import the JSON).
- Headshot: `site/public/images/gideon-<w>.avif|webp` (w = 480, 960), a chest-up crop, plus `site/public/images/og.png` (1200×630) built by Leo later, or by Anita if she has time.
- A blur placeholder can be the `dominant` color; no extra files.

## Definition of done (Max checks this)
- `cd site && npm run build` passes with zero TypeScript errors.
- No `TODO:` text visible on the page; TODO-valued fields are hidden.
- Reduced motion, reduced transparency and keyboard paths all work.
- Every rule in the brief's §13 checklist holds.
