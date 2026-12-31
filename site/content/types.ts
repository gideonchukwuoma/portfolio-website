// site/content/types.ts
export type Todo = `TODO:${string}`;
export type Link = { label: string; href: string };

export type Profile = {
  name: string; fullName: string; title: string;
  headline: { before: string; emphasis: string; after: string }; // emphasis = the italic serif word(s); used by the OG image
  hero: { intro: string; words: string[] }; // typewriter headline: intro types once, words cycle
  positioning: string;            // one sentence under the H1
  eyebrow: string;                // mono label above H1
  location: string;               // Public location or remote-work label
  availability: string | Todo;    // hero status line; hide if Todo
  email: string;
  bookingUrl: string | null;
  resumeHref: string;             // "/resume"
  socials: Link[];
  moreLinks: Link[];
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
export type SkillGroup = {
  group: string;
  blurb: string;
  illustration: "mobile" | "architecture" | "integrations" | "web" | "quality" | "team";
  items: { name: string; usedIn?: string[] }[];
};
export type Certification = { name: string; issuer: string; issued: string; expires?: string; verifyUrl: string };
export type Project = { name: string; year?: string; publisher?: string; summary: string; stack: string[]; links: Link[]; image?: string; imageAlt?: string };
export type Testimonial = { name: string; title: string | Todo; company?: string; companyUrl?: string; quote: string; featured: boolean; todo?: string };
export type Proof = { value: string; label: string };

export type Shot = {                // refers to an image processed by Anita
  app: "payecards" | "payecards-business" | "wisperia" | "benji" | "benji-vendor" | "benji-rider" | "benji-crm";
  id: string;                       // raw filename without .png, e.g. "02_home"
  darkId?: string;                  // e.g. "02_home_dark"
  alt: string;
};

export type CaseStudyMeta = {
  slug: "payecards" | "benji" | "green-wheels" | "alatpay-flutter" | "wisperia" | "stack-chime";
  title: string;
  headline: { before: string; emphasis: string; after: string };
  summary: string;                // one line for the card
  period: string; role: string; client?: string;
  publisher?: string;             // verified pub.dev publisher domain
  stack: string[]; platforms: string[];
  links: Link[];
  cover: Shot[];                  // devices shown on the homepage card (1–4)
  order: number;
};

export type AnatomyLayer = { n: "01" | "02" | "03" | "04"; label: string; title: string; body: string; snippet?: { lang: string; code: string; approved: boolean } };
