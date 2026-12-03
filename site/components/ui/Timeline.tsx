"use client";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { m, LazyMotion, domAnimation, useScroll, useSpring } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/a11y";

export type TimelineItem = {
  key: string;
  /** Mono date line, e.g. "May 2025 — Present" */
  when: string;
  title: ReactNode;
  org: { name: string; href?: string };
  meta?: string;
  body?: ReactNode;
  link?: { href: string; label: string };
  current?: boolean;
};

/** One component for Experience and Education. The spine fills with scroll progress; static under reduced motion. */
export function Timeline({ items, headingLevel = 3 }: { items: TimelineItem[]; headingLevel?: 3 | 4 }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 170, damping: 30, restDelta: 0.001 });
  const single = items.length === 1;
  const H = headingLevel === 3 ? "h3" : "h4";

  return (
    <LazyMotion features={domAnimation} strict>
      <div ref={ref} className="tl">
        {!single ? (
          <div className="tl-spine" aria-hidden="true">
            <m.div className="tl-fill" style={{ scaleY: reduced ? 1 : fill }} />
          </div>
        ) : null}
      <ol className={single ? "" : "space-y-12 lg:space-y-14"}>
        {items.map((it, i) => (
          <li
            key={it.key}
            data-reveal=""
            style={{ "--reveal-delay": `${Math.min(i, 3) * 50}ms` } as React.CSSProperties}
            className={`relative pl-10 lg:pl-14 ${single ? "lit rounded-[var(--radius-card)] p-6 pl-14 lg:p-10 lg:pl-20" : ""}`}
          >
            <span
              className="tl-dot"
              aria-hidden="true"
              style={single ? { left: "1.5rem", top: "2rem" } : undefined}
              {...(it.current ? { "data-current": "" } : {})}
            />
            <div className="grid gap-2 lg:grid-cols-[220px_1fr] lg:gap-10">
              <p className="t-mono pt-1 text-content-2">
                {it.when}
                {it.current ? <span className="sr-only"> (current)</span> : null}
              </p>
              <div>
                <H className="t-h3">
                  {it.title}
                </H>
                <p className="mt-1 text-content-2">
                  {it.org.href ? (
                    <a className="link" href={it.org.href} target="_blank" rel="noopener noreferrer">
                      {it.org.name}
                    </a>
                  ) : (
                    <span className="text-content">{it.org.name}</span>
                  )}
                  {it.meta ? <span> · {it.meta}</span> : null}
                </p>
                {it.body ? <p className="measure mt-3">{it.body}</p> : null}
                {it.link ? (
                  <Link href={it.link.href} className="link mt-3 inline-flex min-h-11 items-center">
                    {it.link.label}
                  </Link>
                ) : null}
              </div>
            </div>
          </li>
        ))}
      </ol>
      </div>
    </LazyMotion>
  );
}
