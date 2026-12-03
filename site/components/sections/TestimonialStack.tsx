"use client";

import { useId, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";

type TestimonialCard = { name: string; card: ReactNode; text: string };
type Viewer = "all" | number | null;

export function TestimonialStack({ cards }: { cards: TestimonialCard[] }) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const gesture = useRef<{ pointer: number; x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const [active, setActive] = useState(0);
  const [viewer, setViewer] = useState<Viewer>(null);

  function openViewer(selection: Exclude<Viewer, null>) {
    const element = dialog.current;
    if (!element || element.open) return;
    // Mount the selected content before the dialog places focus. Keep it through the exit transition.
    flushSync(() => setViewer(selection));
    element.showModal();
  }

  function cycle(step: number) {
    setActive((index) => (index + step + cards.length) % cards.length);
  }

  function start(event: PointerEvent<HTMLUListElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick.current = false;
    gesture.current = { pointer: event.pointerId, x: event.clientX, y: event.clientY };
  }

  function move(event: PointerEvent<HTMLUListElement>) {
    const start = gesture.current;
    if (!start || start.pointer !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < 10 || Math.abs(dx) <= Math.abs(dy)) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const offset = Math.max(-120, Math.min(120, dx));
    event.currentTarget.style.setProperty("--drag-x", `${offset}px`);
    event.currentTarget.style.setProperty("--drag-rotation", `${offset / 24}deg`);
    event.currentTarget.dataset.dragging = "";
  }

  function finish(event: PointerEvent<HTMLUListElement>) {
    const start = gesture.current;
    if (!start || start.pointer !== event.pointerId) return;
    gesture.current = null;
    delete event.currentTarget.dataset.dragging;
    event.currentTarget.style.removeProperty("--drag-x");
    event.currentTarget.style.removeProperty("--drag-rotation");
    if (event.type !== "pointerup") return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < 14 || Math.abs(dx) <= Math.abs(dy)) return;
    suppressClick.current = true;
    if (Math.abs(dx) >= 48) cycle(dx < 0 ? 1 : -1);
  }

  function saveAll() {
    const file = new Blob([cards.map(({ name, text }) => `${name}\n${text}`).join("\n\n")], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "gideon-chukwuoma-testimonials.txt";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div role="region" aria-label="Testimonials" className="testimonial-stack">
      <p className="testimonial-count t-mono text-content-2">{cards.length} testimonials</p>
      <ul id={id} className="testimonial-deck" aria-label="Swipe or use the arrow buttons to browse testimonials"
        onPointerDown={start} onPointerMove={move} onPointerUp={finish} onPointerCancel={finish}
        onLostPointerCapture={(event) => {
          if (event.target === event.currentTarget) finish(event);
        }}
        onPointerLeave={(event) => {
          if (!event.currentTarget.hasPointerCapture(event.pointerId)) finish(event);
        }}
      >
        {cards.map(({ name, card }, index) => {
          const depth = (index - active + cards.length) % cards.length;
          return (
            <li key={name} inert={depth > 0} aria-hidden={depth > 0 || undefined} data-depth={depth} style={{ "--depth": depth } as CSSProperties}>
              {card}
              <button type="button" className="testimonial-card-open" aria-label={`Read testimonial by ${name}`}
                onClick={(event) => {
                  if (event.detail === 0 || !suppressClick.current) openViewer(index);
                }}
              />
            </li>
          );
        })}
      </ul>
      <div className="testimonial-controls">
        <button type="button" className="btn btn-secondary" aria-label="Previous testimonial" aria-controls={id}
          onClick={() => cycle(-1)}><span aria-hidden="true">←</span></button>
        <span className="t-mono text-content-2" aria-live="polite" aria-atomic="true">{active + 1} / {cards.length}</span>
        <button type="button" className="btn btn-secondary" aria-label="Next testimonial" aria-controls={id}
          onClick={() => cycle(1)}><span aria-hidden="true">→</span></button>
        <button type="button" className="btn btn-secondary testimonial-view-all" onClick={() => openViewer("all")}>
          <svg viewBox="0 0 20 20" width={16} height={16} fill="none" stroke="currentColor" aria-hidden="true">
            <rect x="2" y="2" width="6" height="6" rx="1" /><rect x="12" y="2" width="6" height="6" rx="1" />
            <rect x="2" y="12" width="6" height="6" rx="1" /><rect x="12" y="12" width="6" height="6" rx="1" />
          </svg>
          View all
        </button>
      </div>
      <dialog ref={dialog} className="testimonial-viewer" aria-labelledby={`${id}-title`}>
        {viewer !== null ? (
          <>
            <div className="testimonial-viewer-toolbar">
              <h3 className="t-h3" id={`${id}-title`}>{viewer === "all" ? "All testimonials" : "Testimonial"}</h3>
              <div>
                {viewer === "all" ? <button type="button" className="btn btn-secondary" onClick={saveAll}>Save all</button> : null}
                <form method="dialog"><button className="btn btn-secondary">Close</button></form>
              </div>
            </div>
            {viewer === "all" ? (
              <ul className="testimonial-viewer-grid">
                {cards.map(({ name, card }) => <li key={name}>{card}</li>)}
              </ul>
            ) : cards[viewer]?.card}
          </>
        ) : null}
      </dialog>
      <noscript><ul>{cards.slice(1).map(({ name, card }) => <li key={name}>{card}</li>)}</ul></noscript>
    </div>
  );
}
