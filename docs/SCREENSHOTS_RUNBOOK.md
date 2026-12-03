# Screenshot Runbook — Payecards, Payecards Business, Wisperia + benjiexpress.com (for the portfolio)

> **How to use:** on your Mac, open Terminal in the app's folder, start Claude Code, and say:
> `Follow /Users/gideonchukwuoma/Personal/portfolio-website/docs/SCREENSHOTS_RUNBOOK.md for this app.`
> Run it once in `~/Work/payecards/mobile-app-v3` and once in `~/Work/payecards/payecards_business`. **iOS simulator only. No Android.** (Wisperia is already done.)
> For the website, from any folder say: `Do the "Website: benjiexpress.com" section of /Users/gideonchukwuoma/Personal/portfolio-website/docs/SCREENSHOTS_RUNBOOK.md.`

This replaces the `store-screenshots` skill for this job. That skill is hardcoded for a different app (`recipeai`, `frontend/`, `warm_colors.dart`), and its framing step makes App Store marketing images. The portfolio puts screens into its own phone mockup, so we only need **clean, raw, full-resolution screenshots**.

---

## Rules for Claude Code (read before doing anything)

1. **Make no source changes and no commits in this repo.** This task does not edit the app. The repo's `CLAUDE.md` says to commit after every task; that rule does not apply here, because nothing in the repo changes. Write every output file outside this repo.
2. **Ask before booting a simulator or running a build.** The repo's `CLAUDE.md` requires this. Ask once, at the start of Step 2.
3. **Dev backend and test account only.** Debug builds of both apps already point at the dev backend (`AppUrls.baseUrl` in `kDebugMode`; Business uses `--dart-define-from-file=config/dev.json`). Never run a release/prod build for this. Gideon logs in with a **dev/test account**, never a real customer's account.
4. **Privacy check on every image.** Before saving a capture, open it and look at it. Reject and redo if it shows: a real person's name, real email or phone, real card number (even partly), a real IBAN or account number, a real address, or any balance or transaction that belongs to a real customer. Test-account placeholder data is fine.
5. **No auth screens.** Never capture login, sign-up, OTP, password, PIN, biometrics or 2FA screens. Gideon logs in off-camera. Capture only onboarding and the main app screens.
6. **Every screen in light *and* dark.** Do the whole list in light mode first, then the whole list again in dark mode. Same numbers, with the `_dark` suffix.
7. **Gideon navigates; you capture.** You can't tap the simulator. Gideon moves to each screen and types `snap`. You capture, check, name and save. Then tell him the next screen on the list.

---

## Step 1 — Prerequisites

```bash
flutter --version
xcrun simctl list devices available | grep -E "iPhone (16|17) Pro Max|iPhone 15 Pro Max"
```
- Use an iPhone **Pro Max** simulator (6.7–6.9"). Gideon uses **iPhone 17 Pro Max `44FA7D8B-7A38-4FBF-BBE8-4F8B8A75FCB3`**. If he names another one, use that instead.
- Note the UDID. Record which simulators are **already booted** (`xcrun simctl list devices booted`); don't shut those down at the end.

## Step 2 — Boot, clean the status bar, launch (ask first)

Ask: *"OK to boot the <device> simulator and run the app in debug against the dev backend?"* When Gideon says yes:

```bash
xcrun simctl boot <UDID> 2>/dev/null
open /Applications/Xcode.app/Contents/Applications/DeviceHub.app   # Xcode 27 has no Simulator.app; DeviceHub shows the simulator window
# Apple-style clean status bar: 9:41, full battery, full signal
xcrun simctl status_bar <UDID> override --time "9:41" --batteryState charged --batteryLevel 100 --cellularMode active --cellularBars 4 --wifiBars 3 --dataNetwork wifi
xcrun simctl ui <UDID> appearance light
```
Launch the app:
- **Payecards:** `flutter run -d <UDID>`
- **Payecards Business:** `flutter run -d <UDID> --dart-define-from-file=config/dev.json`
- **Wisperia:** `flutter run -d <UDID>` (offline-first, no login needed)

Ask Gideon to log in with the test account (Payecards apps only), then go to the first screen on the list.

## Step 3 — Capture loop

**Two passes:**
1. **Light pass:** go through the whole shot list in light mode.
2. **Dark pass:** switch the app to dark mode, then go through the same list again.
   - **Payecards and Payecards Business don't follow the system setting** (`ThemeService` defaults to `ThemeMode.light`). Ask Gideon to switch the theme inside the app (Settings → App theme → Dark). The simulator appearance toggle won't change it.
   - **Wisperia follows the system setting.** Run `xcrun simctl ui <UDID> appearance dark`. If it doesn't change, ask Gideon to switch it in the app's Settings.
   - At the end, switch everything back to light.

When Gideon types `snap`:
```bash
OUT=/Users/gideonchukwuoma/Personal/portfolio-website/public/work/<app>/raw
mkdir -p "$OUT/ios"
xcrun simctl io <UDID> screenshot --type=png "$OUT/ios/<NN>_<screen>.png"
```
- `<app>` = `payecards`, `payecards-business` or `wisperia`. Everything goes in `raw/ios/`. `<NN>_<screen>` comes from the shot list below (e.g. `02_home.png`).
- Open the PNG and run the privacy check (Rule 4). Also check for loading spinners, empty states, error toasts, debug banners and the keyboard. Any of those means redo.
- In the dark pass, save as `<NN>_<screen>_dark.png`.
- After each good capture, say what's next on the list.

## Step 4 — Shot lists

Prefer screens **Gideon built or substantially worked on**. Ask him to skip any he didn't touch, because the case study must be honest. Aim for 6–8 good shots per app. Quality beats coverage.

### Payecards (`mobile-app-v3`) → `public/work/payecards/raw/`
Each row is captured twice on iOS: light, then dark.

| # | Screen (view folder) | Why |
|---|---|---|
| 01 | `onboarding` (first slide) | First impression |
| 02 | `home` (dashboard with test balances) | Hero / anatomy phone candidate |
| 03 | `main_wallet` or `wallet_details_screen` | Multi-currency wallets |
| 04 | `transfer_enter_amount` | Money-movement flow, step 1 |
| 05 | `transfer_preview` | Flow, step 2 |
| 06 | `success_screen` (after a dev transfer) | Flow, done |
| 07 | `newcard_carddesign` | Virtual card design: visual |
| 08 | `buy_and_sell_crypto` or `trade` | Breadth |
| 09 | `kyc_scan` (camera guide, **no real ID in frame**). **Optional:** ask Gideon | His KYC refactor story. Skip it if he counts it as an auth flow; the case study can tell that story with code instead |

### Payecards Business (`payecards_business`) → `public/work/payecards-business/raw/`
| # | Screen (view folder) | Why |
|---|---|---|
| 01 | `home` | Business dashboard |
| 02 | `gateway` or `gateway_reports` | Payment gateway: what makes it "business" |
| 03 | `gateway_orders` or `gateway_customers` | Gateway depth |
| 04 | `invoicing_tools` | Business tooling |
| 05 | `payment_link` | Business tooling |
| 06 | `payroll_management` or `expense_management` | Business tooling |
| 07 | `user_roles` or `my_users` | Team/permissions |

Each row is captured twice on iOS: light, then dark.

### Wisperia: **done** (13 iOS shots in `public/work/wisperia/raw/ios/`). Don't re-run.
| # | Screen | Why |
|---|---|---|
| 01 | `onboarding` (first page) | First impression |
| 02 | `home` (today's quote) | Hero screen |
| 03 | `discover` | Browsing |
| 04 | `categories` | Curated categories |
| 05 | `favorites` (with a few saved) | Offline-first storage (Isar) |
| 06 | `settings` | Theming/options |



If a screen is empty on the dev account (no orders, no invoices), tell Gideon and skip it. Don't fake data in the app.

## Website: benjiexpress.com

No simulator needed. Ask Gideon before installing anything. On the Mac:
```bash
OUT=/Users/gideonchukwuoma/Personal/portfolio-website/public/work/benji/raw/website
mkdir -p "$OUT"
npx -y playwright@latest install chromium
npx -y playwright@latest screenshot --viewport-size=1440,900 --wait-for-timeout=15000 https://benjiexpress.com "$OUT/01_home_desktop.png"
npx -y playwright@latest screenshot --viewport-size=1440,900 --wait-for-timeout=15000 --full-page https://benjiexpress.com "$OUT/02_home_desktop_full.png"
npx -y playwright@latest screenshot --device="iPhone 15 Pro Max" --wait-for-timeout=15000 https://benjiexpress.com "$OUT/03_home_mobile.png"
```
- It's a Flutter web app: it shows a black splash for several seconds, hence the 15s wait. Open every PNG. If it still shows the splash, raise the wait to 25000 and retake.
- The stat counters (vendors, customers, rating) count up on load. If a capture shows "0+ / 0k+ / 0.0", retake with a longer wait. Don't publish a shot with zeros.
- `--full-page` may only capture the first screen, because Flutter scrolls inside a canvas. If so, keep the viewport shots and skip it.
- Also capture 1–2 inner pages Gideon names (e.g. a vendor or product page), same commands.

## Step 5 — Finish

```bash
# iOS
xcrun simctl status_bar <UDID> clear
xcrun simctl ui <UDID> appearance light
# Shut down only if this run booted it:
xcrun simctl shutdown <UDID>
git -C "$(pwd)" status --short   # must be empty: confirm nothing in the app repo changed
```
Report to Gideon:
- the files saved (name, size, pixel dimensions: expect about 1290×2796 or 1320×2868)
- any screens skipped, and why
- confirmation that every image passed the privacy check and that `git status` in the app repo is clean

Don't commit anything in the portfolio repo either. Gideon decides what to commit.
