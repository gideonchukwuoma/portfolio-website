import Link from "next/link";
import type { CaseStudyMeta } from "@/lib/content";
import { PointerArea } from "@/components/ui/PointerArea";
import { WorkVisual } from "./WorkVisual";

/** SPEC §5.1. Tilt on the outer card, float on the inner device wrappers. The title is the one link (stretched). */
export function WorkCard({ study, className = "" }: { study: CaseStudyMeta; className?: string }) {
  return (
    <PointerArea as="article" className={`work-card rise flex flex-col p-5 lg:p-8 ${className}`}>
      <div className={`work-media ${study.cover.length ? "" : "work-media-flat"}`} data-float-root="">
        <WorkVisual study={study} />
      </div>
      <div className="mt-6 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="t-mono text-content-2">
            {study.client ? `${study.client} · ` : ""}
            {study.period}
            {study.publisher ? ` · Published under ${study.publisher}` : ""}
          </p>
          <h3 className="t-h3 mt-2">
            <Link
              href={`/work/${study.slug}`}
              scroll={false}
              className="after:absolute after:inset-0 after:z-[3] after:rounded-[inherit] after:content-[''] focus-visible:outline-none"
            >
              {study.title}
              <span className="sr-only">: read the case study</span>
            </Link>
          </h3>
          <p className="mt-2 text-content-2">{study.summary}</p>
        </div>
        <span className="work-arrow" aria-hidden="true">
          →
        </span>
      </div>
      <ul className="mt-auto flex flex-wrap gap-2 pt-4" aria-label="Stack">
        {study.stack.slice(0, 5).map((t) => (
          <li key={t} className="chip">
            {t}
          </li>
        ))}
      </ul>
    </PointerArea>
  );
}
