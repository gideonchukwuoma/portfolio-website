import { experience, caseStudies } from "@/lib/content";
import { range } from "@/lib/format";
import { Section } from "@/components/ui/Section";
import { Timeline } from "@/components/ui/Timeline";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <Timeline
        items={experience.map((e) => {
          const cs = e.caseStudy ? caseStudies.find((c) => c.slug === e.caseStudy) : undefined;
          return {
            key: `${e.company}-${e.start}`,
            when: range(e.start, e.end),
            title: e.role,
            org: { name: e.company, href: e.companyUrl },
            meta: e.type,
            body: e.impact,
            current: e.end === "Present",
            link: cs ? { href: `/work/${cs.slug}`, label: "Case study", srSuffix: `: ${cs.title}` } : undefined,
          };
        })}
      />
    </Section>
  );
}
