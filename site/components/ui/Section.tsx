import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** Section header per SPEC §0: (optional eyebrow) → H2 → intro (lead, 56ch) → content. */
export function Section({
  id,
  title,
  intro,
  label,
  children,
  className = "",
  tone = "default",
}: {
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  label?: ReactNode;
  children: ReactNode;
  className?: string;
  tone?: "default" | "raised";
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`section-y ${tone === "raised" ? "bg-surface-raised" : ""} ${className}`}>
      <div className="container-site">
        <Reveal className="mb-12 lg:mb-16">
          {label ? <div className="mb-4">{label}</div> : null}
          <h2 id={`${id}-title`} className="t-h2">
            {title}
          </h2>
          {intro ? <p className="t-lead mt-6 max-w-[56ch] text-content-2">{intro}</p> : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
