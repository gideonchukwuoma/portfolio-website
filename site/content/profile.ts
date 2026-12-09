import type { Profile } from "./types";

export const profile: Profile = {
  name: "Gideon Chukwuoma",
  fullName: "Gideon Chimemerie Chukwuoma",
  title: "Mobile Engineer (Flutter)",
  headline: { before: "Production mobile apps you can ", emphasis: "take apart", after: "." },
  hero: {
    // \u2060 (word joiner) after the hyphen keeps "production-ready" on one line.
    intro: "I turn ideas into production-\u2060ready ",
    // Cycles in this order. Lead with delivery, not fintech (brief §2).
    words: ["delivery apps", "payment apps", "fintech apps", "mobility apps", "crypto apps", "offline-first apps"],
    subtitle: "Flutter apps for Android and iOS, built clean enough to take apart.",
  },
  positioning:
    "Flutter engineer shipping Android and iOS apps since 2020, across delivery, mobility, payments and consumer apps.",
  eyebrow: "Flutter · Android & iOS · Since 2020",
  location: "Remote, worldwide.",
  availability: "TODO: availability line",
  email: "gideon.dart@gmail.com",
  bookingUrl: null,
  resumeHref: "/resume",
  socials: [
    { label: "GitHub", href: "https://github.com/gideonchukwuoma" },
    { label: "LinkedIn", href: "https://linkedin.com/in/gideonchukwuoma" },
    // X omitted until Gideon confirms the account is active (brief §2 Links)
  ],
  moreLinks: [
    { label: "Google Developer Profile", href: "https://me.developers.google.com/u/gideonchukwuoma" },
    { label: "Instagram", href: "https://www.instagram.com/gideon.chukwuoma/" },
  ],
  about: [
    "I'm a Flutter engineer based in Enugu, Nigeria. I've been building Android and iOS apps since 2020, across delivery, mobility and payments. I also built Wisperia, an offline-first daily quotes app.",
    "Today I build the Payecards and Payecards Business apps with Stacked (MVVM). Before that I built the UI for the four apps in the Benji delivery platform at BOMACH Group, and the Green Wheels rider and driver apps at Teranium.",
    "I like taking finished designs to production with the backend and design teams, reviewing code, and mentoring junior developers on architecture and state management. I also published AlatPayFlutter, an open-source payment SDK on pub.dev.",
  ],
  now: [
    { label: "Payecards", text: "Building the consumer and Business apps, plus work on the payecards.com website." },
    { label: "Mercor", text: "Software-engineering tasks used to train AI models (Project Dawn)." },
    { label: "Altior", text: "Building altiorcrm.com, altiorlogistics.com and more with Altior Essentials." },
    { label: "Eduralabs", text: "Co-founder of Eduralabs AI." },
  ],
};
