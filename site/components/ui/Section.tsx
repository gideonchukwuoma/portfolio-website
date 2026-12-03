import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({
  id,
  title,
  intro,
  label,
  children,
  className = "",
  tone = "default",
  headingClassName = "",
}: {
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Optional small label above the heading. Use sparingly. */
  label?: ReactNode;
  children: ReactNode;
  className?: string;
  tone?: "default" | "raised" | "dark";
  headingClassName?: string;
}) {
  const toneClass =
    tone === "raised" ? "bg-surface-raised" : tone === "dark" ? "section-dark" : "";
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-24 lg:py-40 ${toneClass} ${className}`}>
      <div className="container-site">
        <Reveal className="mb-10 lg:mb-16">
          {label ? <div className="mb-4">{label}</div> : null}
          <h2 id={`${id}-title`} className={`t-h2 ${headingClassName}`}>
            {title}
          </h2>
          {intro ? <p className="measure mt-4 text-content-2">{intro}</p> : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
