import type { CSSProperties } from "react";
import type { CaseStudyMeta } from "@/lib/content";
import { Phone } from "@/components/ui/Phone";
import { firstApprovedCode, flowSteps } from "@/lib/caseStudyExtras";

/**
 * The card / case-study hero visual (SPEC §5.1).
 * - Two shots (Payecards): consumer in front, Business behind, offset right and up, scaled .94.
 * - Three or more (Benji): one row, bottom-aligned, slightly overlapping, phase-offset floats.
 * - No shots: a code panel (the first approved code block, or the numbered flow).
 */
export function WorkVisual({ study, size = "card" }: { study: CaseStudyMeta; size?: "card" | "page" }) {
  const n = study.cover.length;
  const page = size === "page";

  if (n === 1 || n === 2) {
    const [front, back] = study.cover;
    const w = page ? "[--device-w:200px] md:[--device-w:280px]" : "[--device-w:120px] lg:[--device-w:180px]";
    const sizes = page ? "(min-width: 768px) 280px, 200px" : "(min-width: 1024px) 180px, 120px";
    return (
      <div className="relative" style={back ? { translate: "-17% 0" } : undefined}>
        {back ? (
          <div className="absolute bottom-4 left-[34%] origin-bottom scale-[0.94]">
            <Phone shot={back} float floatDelay={1.2} className={w} sizes={sizes} />
          </div>
        ) : null}
        <div className="relative z-[1]">
          <Phone shot={front!} float floatDelay={0} className={w} sizes={sizes} />
        </div>
      </div>
    );
  }

  if (n >= 3) {
    return (
      <div className={`flex w-full items-end justify-center ${page ? "max-w-[960px] gap-[3%]" : "px-[2%]"}`}>
        {study.cover.map((s, i) => (
          <div
            key={`${s.app}/${s.id}`}
            className={page ? "w-[23%]" : `w-[30%] ${i > 0 ? "-ml-[6%]" : ""}`}
            style={{ zIndex: n - i } as CSSProperties}
          >
            <Phone
              shot={s}
              float
              floatDelay={i * 1.2}
              buttons={page}
              sizes={page ? "(min-width: 1024px) 220px, 23vw" : "(min-width: 1024px) 160px, 30vw"}
            />
          </div>
        ))}
      </div>
    );
  }

  const code = firstApprovedCode(study.slug);
  if (code) {
    return (
      <div className={`code-panel ${page ? "max-w-[640px]" : ""}`}>
        <p className="t-mono mb-3 text-content-2">{code.lang}</p>
        <pre className="overflow-x-auto">
          <code>{code.code}</code>
        </pre>
      </div>
    );
  }

  const steps = flowSteps(study.slug);
  if (steps.length) {
    return (
      <div className={`code-panel ${page ? "max-w-[640px]" : ""}`}>
        <p className="t-mono mb-3 text-content-2">How a ride request flows</p>
        <ol className="space-y-2">
          {steps.map((s, i) => (
            <li key={i} className="flex gap-3">
              <span className="text-content-2">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="font-semibold">{s.actor}</span> <span className="text-content-2">{s.action}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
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
