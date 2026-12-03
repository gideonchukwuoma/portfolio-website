import { skills } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

/** SPEC §5.4: grouped lists, no card chrome, no levels. */
export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={(i % 3) * 50} className="border-t border-hairline pt-4">
            <h3 className="t-mono text-content-2">{g.group}</h3>
            <ul className="mt-4 space-y-2">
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
