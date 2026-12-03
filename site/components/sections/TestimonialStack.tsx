"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { reducedMotionNow } from "@/lib/a11y";

export function TestimonialStack({ cards }: { cards: ReactNode[] }) {
  const list = useRef<HTMLUListElement>(null);
  const id = useId();
  const [active, setActive] = useState(0);

  function goTo(index: number) {
    const scroller = list.current;
    const item = scroller?.children.item(index);
    if (!(item instanceof HTMLElement) || !scroller) return;
    scroller.scrollTo({ left: item.offsetLeft, behavior: reducedMotionNow() ? "instant" : "smooth" });
  }

  return (
    <div role="region" aria-label="Featured testimonials" className="testimonial-stack">
      <ul
        ref={list}
        id={id}
        tabIndex={0}
        aria-label="Swipe or use the arrow buttons to browse featured testimonials"
        className="testimonial-slides"
        onScroll={({ currentTarget }) => {
          const left = currentTarget.scrollLeft;
          const maxScroll = currentTarget.scrollWidth - currentTarget.clientWidth;
          if (maxScroll > 0 && left >= maxScroll - 1) {
            setActive(cards.length - 1);
            return;
          }
          let index = 0;
          let distance = Infinity;
          for (const [i, child] of Array.from(currentTarget.children).entries()) {
            if (!(child instanceof HTMLElement)) continue;
            const delta = Math.abs(child.offsetLeft - left);
            if (delta < distance) {
              index = i;
              distance = delta;
            }
          }
          setActive(index);
        }}
      >
        {cards.map((card, index) => (
          <li key={index} data-current={index === active ? "" : undefined}>{card}</li>
        ))}
      </ul>
      {cards.length > 1 ? (
        <div className="testimonial-controls">
          <button type="button" className="btn btn-secondary" aria-label="Previous testimonial" aria-controls={id}
            onClick={() => goTo((active - 1 + cards.length) % cards.length)}>
            <span aria-hidden="true">←</span>
          </button>
          <span className="t-mono text-content-2" aria-live="polite" aria-atomic="true">
            {active + 1} / {cards.length}
          </span>
          <button type="button" className="btn btn-secondary" aria-label="Next testimonial" aria-controls={id}
            onClick={() => goTo((active + 1) % cards.length)}>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
