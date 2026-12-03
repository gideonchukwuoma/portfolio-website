import { skills } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

/** Grouped lists. No bars, no levels. */
export function Skills() {
  return (
    <Section id="skills" title="Skills" tone="raised">
      <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={(i % 3) * 50}>
            <h3 className="border-b border-hairline pb-3 text-[1.0625rem] font-semibold">{g.group}</h3>
            <ul className="mt-4 space-y-2 text-content-2">
              {g.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
