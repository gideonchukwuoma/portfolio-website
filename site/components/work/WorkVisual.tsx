import type { CaseStudyMeta } from "@/lib/content";
import { Phone } from "@/components/ui/Phone";
import { Code } from "@/components/ui/Code";
import { firstApprovedCode, flowSteps } from "@/lib/caseStudyExtras";

/** Card / case-study hero visual: floating phones when there are shots, otherwise code or the flow. */
export function WorkVisual({ study, size = "card" }: { study: CaseStudyMeta; size?: "card" | "page" }) {
  const n = study.cover.length;
  if (n > 0) {
    const w =
      size === "page"
        ? n >= 4
          ? "w-[clamp(120px,21vw,230px)]"
          : "w-[clamp(150px,28vw,290px)]"
        : n >= 4
          ? "w-[22%]"
          : n === 3
            ? "w-[28%]"
            : "w-[38%]";
    return (
      <div className="flex w-full items-end justify-center gap-[3%] px-[4%]">
        {study.cover.map((s, i) => (
          <Phone
            key={`${s.app}/${s.id}`}
            shot={s}
            float
            floatDelay={i * 1.2}
            className={w}
            sizes={size === "page" ? "(min-width: 1024px) 290px, 30vw" : "(min-width: 1024px) 200px, 40vw"}
          />
        ))}
      </div>
    );
  }

  const code = firstApprovedCode(study.slug);
  if (code) {
    return (
      <div className="mx-auto w-full max-w-[520px] px-5" data-float-root="">
        <div className="float" style={{ "--float-delay": "0s" } as React.CSSProperties}>
          <Code lang={code.lang} code={code.code} approved compact className="shadow-[var(--shadow-key)]" />
        </div>
      </div>
    );
  }

  const steps = flowSteps(study.slug);
  if (steps.length) {
    return (
      <ol className="mx-auto w-full max-w-[460px] space-y-2 px-5" aria-label={`${study.title}: how a request flows`}>
        {steps.map((s, i) => (
          <li
            key={i}
            className="flex items-baseline gap-3 rounded-[var(--radius-control)] border border-hairline bg-surface-raised px-4 py-3 text-[0.9375rem]"
          >
            <span className="t-mono shrink-0 text-accent">{String(i + 1).padStart(2, "0")}</span>
            <span>
              <span className="font-semibold">{s.actor}</span> <span className="text-content-2">{s.action}</span>
            </span>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ul className="flex flex-wrap justify-center gap-2 px-6" aria-label={`${study.title} stack`}>
      {study.stack.map((t) => (
        <li key={t} className="chip">
          {t}
        </li>
      ))}
    </ul>
  );
}
