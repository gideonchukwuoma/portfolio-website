# John: content handoff

All content lives in `site/content/`. Checks run:
- `tsc --noEmit --strict` on every `.ts` file passes.
- All four `.mdx` files compile with `@mdx-js/mdx`.

## TODOs left in content (the UI must hide these)
| File | Field | Missing |
|---|---|---|
| profile.ts | `availability` | `"TODO: availability line"`. Hide the status line until Gideon supplies it. |
| testimonials.ts | David Anigbo `title` | Job title at BOMACH Group |
| testimonials.ts | Emmanuel Umeh `title` | Job title at Webxiel |
| testimonials.ts | Gospel Obi Okwuchukwu `title` | Job title at Teranium |
| testimonials.ts | Gospel `todo` | Approval of the wording ("a one of a kind" vs "one-of-a-kind") or a new line. The quote is kept exactly as given. |
| testimonials.ts | Divine Chukwunyem `todo` | The company or project they worked on together (`featured:false`) |
| testimonials.ts | Chidubem Adimonye `todo` | The company or project they worked on together (`featured:false`) |
| certifications.ts | (empty array) | None supplied, so omit the section |
| profile.ts | `bookingUrl: null` | No booking link, so hide the booking CTA |

## Questions for Gideon
1. **Availability line:** "Open to contract work", full-time, or hide it?
2. **Testimonial job titles** for David, Emmanuel and Gospel. Should Gospel's wording change? Who were Divine and Chidubem working with you on (company or project), or should they be dropped?
3. **Code snippets:** please approve or correct these.
   - Anatomy layers 01–03 and the two Payecards snippets (`approved:false`). They're simplified shapes, not real code. Names such as `WalletService`, `CardService`, `HomeShimmer`, `removeKycKeys` and `mediaStore` are illustrative.
   - The Green Wheels GetX/FCM snippet (`approved:false`). It's illustrative and hasn't been checked against the repo.
   - The AlatPayFlutter snippet (`approved:true`, as instructed). Its parameter names (`apiKey`, `businessId`, `amount`, `currency`, `email`, `onSuccess`, `onError`) are generic guesses, not the real API. Please align them with the published package's actual signature before launch.
4. **Eduralabs "Now" line:** I wrote "Co-founder of Eduralabs AI." The brief only says to mention Eduralabs in one line and doesn't state the role. Please confirm the wording. Note that "Founder and CEO, Edura" as a headline is banned. This is only a Now item.
5. **X account:** is x.com/gideonchukwuoma active? The brief says to omit it otherwise. It's included for now.
6. **Benji CRM screenshot `02`** (vendor list with faces and emails) is public on the App Store, but I deliberately didn't use it. CRM `01` (dashboard) is used instead. Say if you'd rather show the list.
7. **Green Wheels dates:** the case study uses Jul 2024 – Mar 2025 (from the brief). The Teranium role starts Jun 2024. Is that correct?

## For Leo
- **`<Code>` usage:** in MDX I wrap a normal fenced code block in `<Code lang="dart" approved={false}>` with blank lines around it, so `children` arrives as the usual `<pre><code className="language-dart">` element. If `approved` is false, render it with an "illustrative / pending approval" treatment, or hide it in production. Your call with Max.
- **`<Step>`:** each case study uses Steps 01 Problem → 02 Role → 03 Stack → 04 Decisions → 05 Outcome. Decisions use `###` subheadings inside Step 04. A short summary paragraph comes before Step 01.
- **"Next project" isn't in the MDX.** Please render it from `caseStudies` order in the layout. The order is Payecards → Benji → Green Wheels → AlatPayFlutter, and AlatPayFlutter wraps to Payecards.
- **`cover: []`** for `green-wheels` and `alatpay-flutter`. They have no screenshots, and the contract says 1–4 shots, but there's nothing honest to put there. The cards need a non-image treatment (a code snippet or flow diagram for Green Wheels, a code snippet plus a pub.dev badge for AlatPay).
- **`projects.ts` Wisperia `image`** is the manifest key string `"wisperia/03_discover"`, which matches Anita's `<app>/<id>` keys.
- **`testimonials`:** featured = the first four. Divine and Chidubem have `featured:false` and a `todo`. Hide `todo` text. Gospel is featured but has a `todo` about wording approval, which you may want to treat as a launch blocker.
- **Experience dates** use `YYYY-MM` and `"Present"`. Teranium → `green-wheels`, BOMACH → `benji`, Payecards → `payecards`.
- `anatomy.ts` layer 04 (Delivery) has no snippet by design.
- Process note: to run the MDX check I briefly put a script in `site/node_modules/` and then deleted it. Nothing else outside `content/` was touched.

## For Anita: shots referenced (please make sure all are processed)
- **payecards:**
  - `02_home`, `03_main_wallet`, `04_transfer_enter_amount`, `05_transfer_preview`, `06_success_screen`, `07_cards`, `08_buy_and_sell_crypto`
  - each with its `_dark` variant
- **payecards-business:**
  - `01_home`, `06_payroll_management`, `07_my_users` (each with `_dark`)
  - `02_gateway` (light only, since no dark capture exists)
- **benji:** `02`, `06`, `07`, `10`
- **benji-vendor:** `01`, `07`, `08`
- **benji-rider:** `04`
- **benji-crm:** `01`
- **wisperia:** `03_discover`

No excluded images are referenced (`01_onboarding_6`, `auth_entry`, Business `08_banking` and the Business Dark onboarding set aren't used).

---

## Phase B (after Max's review)

### For Leo: wire these up
- **New file `site/content/sections.ts`** has three exports, each of type `{ title?: string; headline?: {before, emphasis, after}; intro: string }`. Render `emphasis` in the italic serif.
  - `anatomySection`: `headline` ("Inside a *Payecards* screen.") plus an `intro`. Replaces the hard-coded copy in `app/page.tsx`.
  - `workSection`: `title` "Selected work" plus an `intro`. Replaces the `intro` prop in `components/sections/Work.tsx`.
  - `contactSection`: `headline` ("Let's build something people *trust*.") plus an `intro`. Replaces the copy in `components/sections/Contact.tsx`.
- **`Project` has a new optional field `imageAlt?: string`** (added to `types.ts`). Use it as the alt for the project image. Wisperia has one; Suitess has no image.
- **Benji cover changed:** `benji-rider` `04` → `03`, because `04` shows phone numbers.

### For Anita: shot list changes
- **Added:** `benji-rider/03`, `benji-crm/03`, `benji-crm/04`
- **No longer used:**
  - `payecards-business/07_my_users` (+ `_dark`)
  - `benji-rider/04`, `benji-vendor/01`, `benji-vendor/08`
- **Note on Benji phone numbers:** `benji-vendor/02` and `benji-rider/04` show phone numbers. `benji-vendor/08` shows a CAC number and a street address. None of the three is used.

### Rule applied
No screen appears twice on a page, counting the case-study hero (the `cover` shots).
- **Payecards:** the first row (which repeated the covers) became wallet, cards and crypto, and the Outcome row was dropped to avoid repeating them.
- **Benji:** the opening four-app row (which repeated the covers) was removed. The "one design language" row is now CRM `03` and `04`, since the vendor's Business Details screen is already the cover.
