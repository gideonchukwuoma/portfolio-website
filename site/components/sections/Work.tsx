import { caseStudies, workSection } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { Headline } from "@/components/ui/Headline";
import { ScreenshotGallery } from "@/components/work/ScreenshotGallery";
import { WorkCard } from "@/components/work/WorkCard";

// SPEC §0 work grid: 7+5, then 5+7, then full width.
const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export function Work() {
  return (
    <Section id="work" className="!pb-12 lg:!pb-16" title={<Headline headline={workSection.headline} title={workSection.title} />} intro={workSection.intro}>
      <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
        {caseStudies.map((s, i) => (
          <div key={s.slug} className={`flex min-w-0 flex-col gap-2 ${i >= 4 ? "lg:col-span-12" : SPANS[i % SPANS.length]}`}>
            <WorkCard study={s} className="flex-1" />
            <ScreenshotGallery study={s} compact />
          </div>
        ))}
      </div>
    </Section>
  );
}
