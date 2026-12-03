import { caseStudies } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { WorkCard } from "@/components/work/WorkCard";

export function Work() {
  return (
    <Section id="work" className="!pb-16 lg:!pb-24" title="Selected work" intro="Four projects, from production fintech to an open-source payments SDK.">
      <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
        {caseStudies.map((s) => (
          <WorkCard key={s.slug} study={s} />
        ))}
      </div>
    </Section>
  );
}
