// Section copy that used to be hard-coded in components.
// `emphasis` is rendered in the italic serif, as in the H1.
type Headline = { before: string; emphasis: string; after: string };
type SectionCopy = { title?: string; headline?: Headline; intro: string };

export const anatomySection: SectionCopy = {
  headline: { before: "Inside a ", emphasis: "Payecards", after: " screen." },
  intro: "One real screen, taken apart into the four layers I work in: interface, state, services and delivery.",
};

export const workSection: SectionCopy = {
  title: "Selected work",
  intro:
    "Two fintech apps at Payecards, the four-app Benji delivery platform, the Green Wheels ride-hailing pair, and an open-source payments SDK.",
};

export const contactSection: SectionCopy = {
  headline: { before: "Let's build something people ", emphasis: "trust", after: "." },
  intro: "Email is the quickest way to reach me. I work remotely from Enugu, Nigeria, on WAT (UTC+1).",
};
