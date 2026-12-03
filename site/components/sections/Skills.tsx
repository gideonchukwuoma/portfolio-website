import { skills } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./Skills.module.css";

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <ul className={styles.grid}>
        {skills.map(({ group, blurb, illustration, items }, index) => (
          <Reveal key={group} as="li" delay={(index % 3) * 50} className={styles.card}>
            <div className={styles.heading}>
              <div>
                <h3 className="t-h3">{group}</h3>
                <p className="mt-2 t-small text-content-2">{blurb}</p>
              </div>
              <div className={styles.illustration} data-shape={illustration} aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </div>
            <details className={`animated-disclosure ${styles.details}`}>
              <summary>Tools and project examples</summary>
              <ul className={styles.items}>
                {items.map(({ name, usedIn }) => (
                  <li key={name}>
                    <span className="font-medium">{name}</span>
                    {usedIn?.length ? <span className="block t-small text-content-2">{usedIn.join(" · ")}</span> : null}
                  </li>
                ))}
              </ul>
            </details>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
