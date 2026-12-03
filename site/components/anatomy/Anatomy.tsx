"use client";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { m, LazyMotion, domAnimation, useScroll, useTransform } from "motion/react";
import type { AnatomyLayer } from "@/lib/content";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { useCoarsePointer, useMediaQuery, usePrefersReducedMotion } from "@/lib/a11y";

/**
 * The signature: scroll lifts the Payecards phone apart into the four layers Gideon builds.
 * Desktop + fine pointer + motion allowed: pinned (≤150vh), planes separate on z via CSS 3D, driven by
 * Motion's useScroll writing one CSS variable (--p). Otherwise (touch, small screens, reduced motion, no JS):
 * a static labelled stack, nothing pinned. All text is real DOM in reading order either way.
 */
export function Anatomy({
  layers,
  phone,
  snippets,
  title,
}: {
  layers: AnatomyLayer[];
  /** Server-rendered <Phone> for layer 01. */
  phone: ReactNode;
  /** Server-rendered <Code> per layer index (null when hidden in production). */
  snippets: (ReactNode | null)[];
  title: ReactNode;
}) {
  const track = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const coarse = useCoarsePointer();
  const wide = useMediaQuery("(min-width: 1024px)");
  const pin = wide && !coarse && !reduced;

  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const p = useTransform(scrollYProgress, [0.04, 0.9], [0, 1], { clamp: true });

  return (
    <LazyMotion features={domAnimation} strict>
      <m.section
        id="anatomy"
        aria-labelledby="anatomy-title"
        className="anat relative"
        data-pin={pin ? "on" : "off"}
        style={(pin ? { "--p": p } : { "--p": 1 }) as unknown as CSSProperties}
      >
        <div ref={track} className="anat-track">
          <div className="anat-sticky">
            <div className="container-site grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
              <div>
                <h2 id="anatomy-title" className="t-h2 lg:text-[clamp(2rem,1.2rem+2vw,3rem)]" data-reveal="">
                  {title}
                </h2>
                <ol className="mt-10 space-y-7 lg:mt-8 lg:space-y-5">
                  {layers.map((l, i) => (
                    <li key={l.n} className={`anat-callout anat-vis-${i} max-w-[52ch]`} {...(pin ? {} : { "data-reveal": "" })}>
                      <MonoLabel n={l.n} as="p">
                        {l.label}
                      </MonoLabel>
                      <h3 className="mt-2 text-[1.125rem] font-semibold leading-snug tracking-tight lg:text-[1.1875rem]">
                        {l.title}
                      </h3>
                      <p className="mt-1 text-[0.9688rem] leading-relaxed text-content-2 lg:text-[0.9375rem] lg:leading-normal">{l.body}</p>
                      {snippets[i] ? <div className="mt-4 lg:sr-only">{snippets[i]}</div> : null}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="anat-scene relative mx-auto hidden w-[var(--anat-w)] lg:block" aria-hidden="true">
                <div className="anat-rig">
                  {layers.map((l, i) => (
                    <div
                      key={l.n}
                      className={`anat-plane anat-vis-${i}`}
                      data-i={i}
                      style={{ "--i": i } as CSSProperties}
                    >
                      {i === 0 ? (
                        phone
                      ) : (
                        <div className="anat-sheet">
                          <MonoLabel n={l.n} as="p" className="anat-sheet-label">
                            {l.label}
                          </MonoLabel>
                          <p className="text-[1.0625rem] font-semibold leading-snug tracking-tight">{l.title}</p>
                          {snippets[i] ?? <p className="text-[0.875rem] leading-relaxed text-content-2">{l.body}</p>}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </m.section>
    </LazyMotion>
  );
}
