"use client";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { m, LazyMotion, domAnimation, useScroll, useTransform } from "motion/react";
import type { AnatomyLayer } from "@/lib/content";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { useCoarsePointer, useMediaQuery, usePrefersReducedMotion } from "@/lib/a11y";
import { schematics } from "./Schematics";

/**
 * The signature: scroll lifts the Payecards phone apart into the four layers Gideon builds (SPEC §6).
 * Desktop + fine pointer + motion allowed: pinned for 150vh, planes separate on z (CSS 3D) from one CSS variable
 * (--p) written by Motion's useScroll. Desktop without motion: a flat offset stack. Touch / small screens:
 * one block per layer with a 2D 4:3 plate. All text is real DOM in reading order in every mode.
 */
export function Anatomy({
  layers,
  phone,
  screen,
  snippets,
  title,
  intro,
}: {
  layers: AnatomyLayer[];
  /** Server-rendered <Phone> for plane 01 (desktop). */
  phone: ReactNode;
  /** Server-rendered bare <Screenshot> for the mobile 01 plate. */
  screen: ReactNode;
  /** Server-rendered <Code> per layer (null when hidden in production). */
  snippets: (ReactNode | null)[];
  title: ReactNode;
  intro?: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const coarse = useCoarsePointer();
  const canPin = useMediaQuery("(min-width: 1024px) and (min-height: 760px)");
  const pin = canPin && !coarse && !reduced;

  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const p = useTransform(scrollYProgress, [0.04, 0.92], [0, 1], { clamp: true });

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
            <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
              <div className="lg:col-span-5">
                <div data-reveal="">
                  <h2 id="anatomy-title" className="t-h2">
                    {title}
                  </h2>
                  {intro ? <p className="mt-4 max-w-[44ch] text-content-2 lg:text-[1rem]">{intro}</p> : null}
                </div>
                <ol className="mt-10 space-y-12 lg:mt-8 lg:space-y-5">
                  {layers.map((l, i) => {
                    const Schem = schematics[i];
                    return (
                      <li key={l.n} className={`anat-callout anat-vis-${i}`} {...(pin ? {} : { "data-reveal": "" })}>
                        <MonoLabel n={l.n} as="p">
                          {l.label}
                        </MonoLabel>
                        <h3 className="mt-2 text-[1.25rem] font-semibold leading-snug tracking-tight">{l.title}</h3>
                        <p className="t-small mt-2 max-w-[44ch] text-content-2 lg:text-[0.9375rem]">{l.body}</p>
                        {/* Mobile / touch: a 2D plate per layer (SPEC §6). */}
                        <div className={`anat-plate mt-6${i === 0 ? " anat-plate-interface" : ""}`} aria-hidden="true">
                          {i === 0 ? screen : Schem ? <div className="anat-sheet"><Schem /></div> : null}
                        </div>
                        {snippets[i] ? <div className="mt-4 lg:sr-only">{snippets[i]}</div> : null}
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div
                className="anat-scene relative mx-auto hidden w-[var(--anat-w)] lg:col-span-6 lg:col-start-7 lg:block"
                aria-hidden="true"
              >
                <div className="anat-rig">
                  {layers.map((l, i) => {
                    const Schem = schematics[i];
                    return (
                      <div key={l.n} className={`anat-plane anat-vis-${i}`} data-i={i} style={{ "--i": i } as CSSProperties}>
                        {i === 0 ? phone : <div className="anat-sheet">{Schem ? <Schem /> : null}</div>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </m.section>
    </LazyMotion>
  );
}
