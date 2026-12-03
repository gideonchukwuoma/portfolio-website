import type { Project } from "./types";

// "More work": one row each, no case-study pages.
export const projects: Project[] = [
  {
    name: "Wisperia",
    summary: "Offline-first daily-quotes app with curated categories. Built solo and published on Google Play.",
    stack: ["Flutter", "Riverpod", "GoRouter", "Isar", "Dio"],
    links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.wisperia" }],
    // Manifest key "<app>/<id>" (see CONTRACT image contract): Wisperia's Discover screen.
    image: "wisperia/03_discover",
    imageAlt: "Wisperia Discover screen: a grid of quote cards tagged Wealth, Discipline, Stoicism and Productivity, with search and filter",
  },
  {
    name: "Suitess",
    summary: "Property-rental app connecting owners of land, houses and hotels with tenants, with agents able to broker between them.",
    stack: ["Flutter", "GetX", "Paystack", "Node.js", "Google Maps & Places"],
    links: [{ label: "GitHub", href: "https://github.com/gideonchukwuoma/suitess" }],
  },
];
