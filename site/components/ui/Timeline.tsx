"use client";
import Link from "next/link";
import { useRef, type CSSProperties, type ReactNode } from "react";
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
  link?: { href: string; label: string; srSuffix?: string };
  current?: boolean;
};

/**
 * One component for Experience and Education (SPEC §5.2). The spine fills with scroll progress
 * (transform-only); under reduced motion it is a static full line. A single entry renders as a card with no track.
 */
export function Timeline({ items }: { items: TimelineItem[] }) {
  const single = items.length === 1;

  const list = (
    <ol className={single ? "" : "space-y-10 md:space-y-12"}>
      {items.map((it, i) => (
        <li key={it.key} data-reveal="" style={{ "--reveal-delay": `${Math.min(i, 3) * 50}ms` } as CSSProperties}>
          <div className="tl-row">
            <p className="t-mono hidden pt-1 text-right text-content-2 md:block">{it.when}</p>
            <div>
              <span className="tl-dot block" aria-hidden="true" />
            </div>
            <div className="timeline-panel min-w-0">
              <p className="t-mono mb-1 text-content-2 md:hidden">{it.when}</p>
              <h3 className="text-[1.25rem] font-semibold leading-snug tracking-tight">{it.title}</h3>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                {it.org.href ? (
                  <a className="link font-medium no-underline hover:underline" href={it.org.href} rel="noopener">
                    {it.org.name}
                    <span aria-hidden="true"> ↗</span>
                  </a>
                ) : (
                  <span className="font-medium">{it.org.name}</span>
                )}
                {it.current ? <span className="badge-present">Present</span> : null}
              </p>
              {it.meta ? <p className="t-small mt-1 text-content-2">{it.meta}</p> : null}
              {it.body ? <p className="mt-3 max-w-[60ch]">{it.body}</p> : null}
              {it.link ? (
                <Link href={it.link.href} scroll={false} className="link mt-2 inline-flex min-h-11 items-center gap-2 font-medium no-underline hover:underline">
                  {it.link.label}
                  {it.link.srSuffix ? <span className="sr-only">{it.link.srSuffix}</span> : null}
                  <span aria-hidden="true">→</span>
                </Link>
              ) : null}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );

  if (single) return <div className="lit p-6 md:p-8">{list}</div>;

  return <TimelineTrack>{list}</TimelineTrack>;
}

function TimelineTrack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 170, damping: 30, restDelta: 0.001 });

  return (
    <LazyMotion features={domAnimation} strict>
      <div ref={ref} className="relative">
        <div className="tl-spine" aria-hidden="true">
          <m.div className="tl-fill" style={{ scaleY: reduced ? 1 : fill }} />
        </div>
        {children}
      </div>
    </LazyMotion>
  );
}
