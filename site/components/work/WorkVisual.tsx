import type { CaseStudyMeta } from "@/lib/content";
import { Phone } from "@/components/ui/Phone";
import { firstApprovedCode, flowSteps } from "@/lib/caseStudyExtras";

/**
 * The card / case-study hero visual (SPEC §5.1).
 * - Two shots (Payecards): side by side, overlapping ~18%, the second offset down.
 * - Three or more (Benji): one centred row, tops aligned, an even overlap, phase-offset floats.
 * - No shots: a code panel (the first approved code block, or the numbered flow).
 */
export function WorkVisual({ study, size = "card" }: { study: CaseStudyMeta; size?: "card" | "page" }) {
  const n = study.cover.length;
  const page = size === "page";

  if (n === 1 || n === 2) {
    // Payecards: the two apps side by side, overlapping ~18%, the second one offset down (SPEC §5.1, Max phase C).
    const w = page ? "w-[200px] md:w-[260px]" : "w-[112px] lg:w-[165px]";
    const sizes = page ? "(min-width: 768px) 260px, 200px" : "(min-width: 1024px) 165px, 112px";
    // ~18% of the phone width.
    const overlap = page ? "-ml-[36px] md:-ml-[47px]" : "-ml-[20px] lg:-ml-[30px]";
    return (
      <div className="flex items-start justify-center">
        {study.cover.map((s, i) => (
          <div
            key={`${s.app}/${s.id}`}
            className={`${w} relative ${i > 0 ? `${overlap} mt-[10%]` : ""}`}
            style={{ zIndex: n - i }}
          >
            <Phone shot={s} float floatDelay={i * 1.2} sizes={sizes} />
          </div>
        ))}
      </div>
    );
  }

  if (n >= 3) {
    // Keep Wisperia’s three screens fully visible and preserve Benji’s compact four-phone layout.
    const spaced = page || study.slug === "wisperia";
    return (
      <div className={`flex w-full items-start justify-center ${page ? "max-w-[960px] gap-[3%]" : spaced ? "max-w-[560px] gap-[3%]" : ""}`}>
        {study.cover.map((s, i) => (
          <div
            key={`${s.app}/${s.id}`}
            className={page ? "w-[23%]" : spaced ? "w-[31%]" : "w-[34%]"}
            style={{ zIndex: n - i, ...(!spaced && i > 0 ? { marginLeft: "-12%" } : {}) }}
          >
            <Phone
              shot={s}
              float
              floatDelay={i * 1.2}
              buttons={page}
              sizes={page ? "(min-width: 1024px) 220px, 23vw" : "(min-width: 1024px) 180px, 34vw"}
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
