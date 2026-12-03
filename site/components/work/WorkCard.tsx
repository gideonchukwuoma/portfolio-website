import Link from "next/link";
import type { CaseStudyMeta } from "@/lib/content";
import { PointerArea } from "@/components/ui/PointerArea";
import { WorkVisual } from "./WorkVisual";

/** Tilt (±4°) on the outer wrapper, float on the inner device wrappers, so they never share a transform. */
export function WorkCard({ study, wide = false }: { study: CaseStudyMeta; wide?: boolean }) {
  return (
    <PointerArea as="article" className={`lit tilt rise group flex flex-col overflow-hidden ${wide ? "" : ""}`}>
      <div className="flex min-h-[300px] flex-1 items-center justify-center bg-[color-mix(in_srgb,var(--surface)_70%,var(--surface-raised))] pb-10 pt-12 lg:min-h-[400px]">
        <WorkVisual study={study} />
      </div>
      <div className="flex flex-col gap-3 p-6 lg:p-8">
        <p className="t-mono text-content-2">
          {study.client ? `${study.client} · ` : ""}
          {study.period}
        </p>
        <h3 className="t-h3">
          <Link href={`/work/${study.slug}`} className="after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] focus-visible:outline-none">
            {study.title}
          </Link>
        </h3>
        <p className="measure text-content-2">{study.summary}</p>
        <ul className="mt-1 flex flex-wrap gap-2" aria-label="Stack">
          {study.stack.slice(0, 5).map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-2 font-medium text-accent" aria-hidden="true">
          Read the case study
        </p>
      </div>
    </PointerArea>
  );
}
