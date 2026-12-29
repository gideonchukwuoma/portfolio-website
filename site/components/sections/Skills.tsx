import Link from "next/link";
import { skills } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./Skills.module.css";

const projectLinks: Record<string, string> = {
  Payecards: "/work/payecards",
  Benji: "/work/benji",
  "Green Wheels": "/work/green-wheels",
  AlatPayFlutter: "/work/alatpay-flutter",
  Wisperia: "/work/wisperia",
  "Wisperia (Google Play)": "/work/wisperia",
  stack_chime: "/work/stack-chime",
  Suitess: "#projects",
  "This portfolio": "#top",
};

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
                    {usedIn?.length ? (
                      <details className={styles.evidence}>
                        <summary>{name}</summary>
                        <ul aria-label={`Projects using ${name}`}>
                          {usedIn.map((project) => {
                            const href = projectLinks[project];
                            return (
                              <li key={project}>
                                {href ? <Link href={href} scroll={href.startsWith("#")} className="link">{project}</Link> : project}
                              </li>
                            );
                          })}
                        </ul>
                      </details>
                    ) : <span className="font-medium">{name}</span>}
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
