import type { Project } from "./types";

// "More work": one row each. Only stack_chime also has a case study.
export const projects: Project[] = [
  {
    name: "stack_chime",
    year: "2026",
    summary: "Open-source Flutter package for stacking toast notifications. Toasts expand into a list, swipe away, pause their timers and update in place, with control over layout, motion and theming. Pure Dart, on Android, iOS, web, macOS, Windows and Linux.",
    stack: ["Flutter", "Dart", "Open source"],
    links: [
      { label: "pub.dev", href: "https://pub.dev/packages/stack_chime" },
      { label: "GitHub", href: "https://github.com/edura-labs/stack_chime" },
    ],
  },
  {
    name: "Suitess",
    year: "2024",
    summary: "Property-rental app connecting owners of land, houses and hotels with tenants, with agents able to broker between them.",
    stack: ["Flutter", "GetX", "Paystack", "Node.js", "Google Maps & Places"],
    links: [{ label: "GitHub", href: "https://github.com/gideonchukwuoma/suitess" }],
  },
];
