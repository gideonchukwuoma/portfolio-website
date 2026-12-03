import type { SkillGroup } from "./types";

export const skills: SkillGroup[] = [
  { group: "Mobile", items: ["Flutter", "Dart", "Android & iOS releases (Google Play, App Store)"] },
  { group: "State & architecture", items: ["Stacked (MVVM)", "BLoC", "Riverpod", "GetX", "GoRouter", "Modular architecture"] },
  {
    group: "Integrations",
    items: ["Firebase", "REST & GraphQL", "Paystack", "Monnify", "AlatPay", "Google Maps / Places / Geocoding", "Isar", "Dio"],
  },
  { group: "Web", items: ["Next.js", "React"] },
  {
    group: "Quality & monitoring",
    items: ["Sentry", "Firebase Analytics", "Google Analytics", "Microsoft Clarity", "Code review"],
  },
  { group: "Team", items: ["Mentoring juniors and interns", "Cross-functional delivery with design and backend"] },
];
