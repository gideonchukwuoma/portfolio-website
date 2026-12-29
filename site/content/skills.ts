import type { SkillGroup } from "./types";

export const skills: SkillGroup[] = [
  {
    group: "Mobile",
    blurb: "Flutter development and releases across Android and iOS.",
    illustration: "mobile",
    items: [
      { name: "Flutter", usedIn: ["Payecards", "Benji", "Green Wheels", "Wisperia"] },
      { name: "Dart", usedIn: ["Payecards", "Benji", "AlatPayFlutter", "stack_chime"] },
      { name: "Google Play and App Store releases", usedIn: ["Benji", "Wisperia (Google Play)"] },
    ],
  },
  {
    group: "State & architecture",
    blurb: "State management, navigation and boundaries between features.",
    illustration: "architecture",
    items: [
      { name: "Stacked (MVVM)", usedIn: ["Payecards"] },
      { name: "BLoC" },
      { name: "Riverpod", usedIn: ["Wisperia"] },
      { name: "GetX", usedIn: ["Green Wheels", "Suitess"] },
      { name: "GoRouter", usedIn: ["Wisperia"] },
      { name: "Modular architecture", usedIn: ["Payecards", "Wisperia"] },
    ],
  },
  {
    group: "Integrations",
    blurb: "Payments, mapping, messaging and local storage.",
    illustration: "integrations",
    items: [
      { name: "Firebase", usedIn: ["Payecards", "Green Wheels"] },
      { name: "REST & GraphQL" },
      { name: "Paystack", usedIn: ["Green Wheels", "Suitess"] },
      { name: "Monnify", usedIn: ["Benji"] },
      { name: "AlatPay", usedIn: ["AlatPayFlutter"] },
      { name: "Google Maps / Places / Geocoding", usedIn: ["Benji", "Green Wheels", "Suitess"] },
      { name: "Isar", usedIn: ["Wisperia"] },
      { name: "Dio", usedIn: ["Wisperia"] },
    ],
  },
  {
    group: "Web",
    blurb: "React interfaces and Next.js applications.",
    illustration: "web",
    items: [
      { name: "Next.js", usedIn: ["This portfolio"] },
      { name: "React", usedIn: ["This portfolio"] },
    ],
  },
  {
    group: "Quality & monitoring",
    blurb: "Code review, crash reporting and product analytics.",
    illustration: "quality",
    items: [
      { name: "Sentry" },
      { name: "Firebase Analytics" },
      { name: "Google Analytics" },
      { name: "Microsoft Clarity" },
      { name: "Code review" },
    ],
  },
  {
    group: "Team",
    blurb: "Working with designers and backend engineers to ship features.",
    illustration: "team",
    items: [
      { name: "Team management" },
      { name: "Team Leadership" },
      { name: "Collaboration & mutual support" },
      { name: "Adaptability" },
      { name: "Time management & coordination" },
      { name: "Conflict resolution & feedback" },
      { name: "Mentoring juniors and interns" },
      { name: "Cross-functional delivery with design and backend" },
    ],
  },
];
