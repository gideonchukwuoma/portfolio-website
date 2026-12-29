/**
 * The single import point for site content. Components import from here, never from ../content directly,
 * so switching from temporary fixtures to John's files is a change to this one file.
 */
import type { ComponentType } from "react";
import type { CaseStudyMeta } from "../content/types";

export type * from "../content/types";

export { profile } from "../content/profile";
export { experience } from "../content/experience";
export { education } from "../content/education";
export { skills } from "../content/skills";
export { certifications } from "../content/certifications";
export { projects } from "../content/projects";
export { testimonials } from "../content/testimonials";
export { proof } from "../content/proof";
export { anatomySection, workSection, contactSection } from "../content/sections";

export { anatomy } from "../content/anatomy";
import { caseStudies as studies } from "../content/work";
export { projectScreenshots } from "../content/work/screenshots";

export const caseStudies: CaseStudyMeta[] = [...studies].sort((a, b) => a.order - b.order);

type MdxModule = { default: ComponentType<import("mdx/types").MDXProps> };
const bodies: Record<CaseStudyMeta["slug"], () => Promise<MdxModule>> = {
  payecards: () => import("../content/work/payecards.mdx"),
  benji: () => import("../content/work/benji.mdx"),
  "green-wheels": () => import("../content/work/green-wheels.mdx"),
  wisperia: () => import("../content/work/wisperia.mdx"),
  "alatpay-flutter": () => import("../content/work/alatpay-flutter.mdx"),
  "stack-chime": () => import("../content/work/stack-chime.mdx"),
};

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

export async function loadCaseStudyBody(slug: CaseStudyMeta["slug"]) {
  return (await bodies[slug]()).default;
}
