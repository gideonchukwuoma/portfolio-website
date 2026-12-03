import { education } from "@/lib/content";
import { range } from "@/lib/format";
import { Section } from "@/components/ui/Section";
import { Timeline } from "@/components/ui/Timeline";

export function Education() {
  if (!education.length) return null;
  return (
    <Section id="education" title="Education" className="!pt-0">
      <Timeline
        items={education.map((e) => ({
          key: `${e.institution}-${e.start}`,
          when: range(e.start, e.end),
          title: e.qualification,
          org: { name: e.institution },
          meta: e.note,
        }))}
      />
    </Section>
  );
}
