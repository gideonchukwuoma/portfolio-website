import type { Project } from "./types";

const packageLinks = (name: string) => [
  { label: "pub.dev", href: `https://pub.dev/packages/${name}` },
  { label: "GitHub", href: `https://github.com/edura-labs/${name}` },
];

// "More work": one row each. Only stack_chime also has a case study.
export const projects: Project[] = [
  {
    name: "stack_chime",
    year: "2026",
    publisher: "eduralabs.com",
    summary: "Stacking toast notifications. Toasts expand into a list, swipe away, pause their timers and update in place, with control over layout, motion and theming.",
    stack: ["Flutter", "Dart", "Open source"],
    links: packageLinks("stack_chime"),
  },
  {
    name: "hidden_amount",
    year: "2026",
    publisher: "eduralabs.com",
    summary: "Hides balances until someone taps them, one by one or all at once with an eye button. Hidden amounts are kept from screen readers too.",
    stack: ["Flutter", "Dart", "Open source"],
    links: packageLinks("hidden_amount"),
  },
  {
    name: "busy_button",
    year: "2026",
    publisher: "eduralabs.com",
    summary: "A button that shows a spinner until its action is done and ignores a second tap. It looks native on each platform, or wraps a button of your own.",
    stack: ["Flutter", "Dart", "Open source"],
    links: packageLinks("busy_button"),
  },
  {
    name: "status_steps",
    year: "2026",
    publisher: "eduralabs.com",
    summary: "Shows how far a transfer, order or application has come, with animated done, in-progress, waiting and failed steps, down or across the screen.",
    stack: ["Flutter", "Dart", "Open source"],
    links: packageLinks("status_steps"),
  },
  {
    name: "day_groups",
    year: "2026",
    publisher: "eduralabs.com",
    summary: "Lists grouped under Today, Yesterday and dates, with sticky headers. Only the rows near the screen are built, and the groups stay right after midnight.",
    stack: ["Flutter", "Dart", "Open source"],
    links: packageLinks("day_groups"),
  },
  {
    name: "receipt_snap",
    year: "2026",
    publisher: "eduralabs.com",
    summary: "Turns a receipt, or any other widget, into a sharp PNG to save or share, even when it's off screen or much taller than the screen.",
    stack: ["Flutter", "Dart", "Open source"],
    links: packageLinks("receipt_snap"),
  },
  {
    name: "digit_roll",
    year: "2026",
    publisher: "eduralabs.com",
    summary: "Text whose digits roll to their new value, for balances and prices. It takes any formatted text, works with screen readers and respects reduced motion.",
    stack: ["Flutter", "Dart", "Open source"],
    links: packageLinks("digit_roll"),
  },
  {
    name: "live_pages",
    year: "2026",
    publisher: "eduralabs.com",
    summary: "Paged lists that refresh in place. New and changed items are merged in, so a refresh keeps the pages already loaded and the item someone is reading.",
    stack: ["Flutter", "Dart", "Open source"],
    links: packageLinks("live_pages"),
  },
  {
    name: "away_lock",
    year: "2026",
    publisher: "eduralabs.com",
    summary: "Locks an app when someone returns after too long away, and hides it in the app switcher on Android and iOS. The app supplies its own unlock screen.",
    stack: ["Flutter", "Dart", "Open source"],
    links: packageLinks("away_lock"),
  },
  {
    name: "exit_guard",
    year: "2026",
    publisher: "eduralabs.com",
    summary: "Asks before someone leaves a form with unsaved changes, on the back button, the Android back gesture and the iOS swipe.",
    stack: ["Flutter", "Dart", "Open source"],
    links: packageLinks("exit_guard"),
  },
  {
    name: "Suitess",
    year: "2024",
    summary: "Property-rental app connecting owners of land, houses and hotels with tenants, with agents able to broker between them.",
    stack: ["Flutter", "GetX", "Paystack", "Node.js", "Google Maps & Places"],
    links: [{ label: "GitHub", href: "https://github.com/gideonchukwuoma/suitess" }],
  },
];
