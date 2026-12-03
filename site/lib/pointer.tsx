"use client";
/**
 * The pointer as a soft light source (brief §6.3).
 *
 * One pointermove listener for the whole site, throttled to one write per animation frame.
 * Writes on :root   --mx, --my  (0–1, viewport-relative)
 * Writes per element (registered with usePointerLight):
 *   --lx, --ly   (0–1, element-relative, clamped)
 *   --lin        (1 while the pointer is over the element, else 0)
 *   --magx, --magy  (px, magnetic pull: max 6px within 60px of the element; opt-in)
 *
 * Off on coarse pointers and under reduced motion (CSS defaults then apply: centre light, no pull),
 * paused while the tab is hidden, and elements off-screen are skipped (IntersectionObserver).
 * No layout reads happen in the move handler; rects are read once per frame, before any writes.
 */
import { useEffect, useRef, type RefObject } from "react";

type Options = { magnetic?: boolean };
type Entry = { el: HTMLElement; magnetic: boolean; visible: boolean; touched: boolean };

const MAG_RADIUS = 60;
const MAG_MAX = 6;

const entries = new Map<HTMLElement, Entry>();
let px = -1;
let py = -1;
let raf = 0;
let listening = false;
let started = false;
let io: IntersectionObserver | null = null;
let cursor: HTMLDivElement | null = null;
let cursorLabel = "";

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

function enabled() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return (
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !window.matchMedia("(pointer: coarse)").matches &&
    document.visibilityState === "visible"
  );
}

function resetEntry(e: Entry) {
  if (!e.touched) return;
  const s = e.el.style;
  s.removeProperty("--lx");
  s.removeProperty("--ly");
  s.removeProperty("--lin");
  s.removeProperty("--magx");
  s.removeProperty("--magy");
  e.touched = false;
}

function frame() {
  raf = 0;
  if (px < 0) return;
  const root = document.documentElement.style;
  root.setProperty("--mx", (px / window.innerWidth).toFixed(4));
  root.setProperty("--my", (py / window.innerHeight).toFixed(4));

  if (cursor) {
    if (cursor.textContent !== cursorLabel) cursor.textContent = cursorLabel;
    cursor.hidden = !cursorLabel;
    if (cursorLabel) {
      const left = px + 160 > window.innerWidth ? px - 152 : px + 16;
      const top = py + 56 > window.innerHeight ? py - 48 : py + 18;
      cursor.style.transform = `translate3d(${Math.max(4, left)}px, ${Math.max(4, top)}px, 0)`;
    }
  }

  // Read phase.
  const work: { e: Entry; r: DOMRect }[] = [];
  entries.forEach((e) => {
    if (e.visible) work.push({ e, r: e.el.getBoundingClientRect() });
  });
  // Write phase.
  for (const { e, r } of work) {
    const s = e.el.style;
    const inside = px >= r.left && px <= r.right && py >= r.top && py <= r.bottom;
    s.setProperty("--lx", clamp((px - r.left) / (r.width || 1), 0, 1).toFixed(4));
    s.setProperty("--ly", clamp((py - r.top) / (r.height || 1), 0, 1).toFixed(4));
    s.setProperty("--lin", inside ? "1" : "0");
    if (e.magnetic) {
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      // Distance from the element's edge, not its centre.
      const ex = Math.max(r.left - px, 0, px - r.right);
      const ey = Math.max(r.top - py, 0, py - r.bottom);
      const near = Math.hypot(ex, ey) < MAG_RADIUS;
      const dx = near ? clamp((px - cx) * 0.2, -MAG_MAX, MAG_MAX) : 0;
      const dy = near ? clamp((py - cy) * 0.2, -MAG_MAX, MAG_MAX) : 0;
      s.setProperty("--magx", `${dx.toFixed(2)}px`);
      s.setProperty("--magy", `${dy.toFixed(2)}px`);
    }
    e.touched = true;
  }
}

function onMove(ev: PointerEvent) {
  cursorLabel =
    ev.pointerType === "mouse" && ev.target instanceof Element
      ? ev.target.closest<HTMLElement>("[data-cursor-label]")?.dataset.cursorLabel ?? ""
      : "";
  if (ev.pointerType === "touch") {
    if (cursor) cursor.hidden = true;
    return;
  }
  px = ev.clientX;
  py = ev.clientY;
  if (!raf) raf = requestAnimationFrame(frame);
}

function onLeave() {
  px = -1;
  cursorLabel = "";
  if (cursor) cursor.hidden = true;
  entries.forEach(resetEntry);
}

function attach() {
  if (listening) return;
  listening = true;
  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  window.addEventListener("scroll", onLeave, { passive: true });
}

function detach() {
  if (!listening) return;
  listening = false;
  window.removeEventListener("pointermove", onMove);
  document.documentElement.removeEventListener("pointerleave", onLeave);
  window.removeEventListener("scroll", onLeave);
  onLeave();
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
  const root = document.documentElement.style;
  root.removeProperty("--mx");
  root.removeProperty("--my");
  entries.forEach(resetEntry);
}

function sync() {
  if (enabled()) attach();
  else detach();
}

/** Starts the global light. Safe to call many times. */
export function startPointer() {
  if (started || typeof window === "undefined") return;
  started = true;
  io = new IntersectionObserver(
    (list) => {
      for (const it of list) {
        const e = entries.get(it.target as HTMLElement);
        if (e) {
          e.visible = it.isIntersecting;
          if (!e.visible) resetEntry(e);
        }
      }
    },
    { rootMargin: "120px" }
  );
  entries.forEach((e) => io?.observe(e.el));
  for (const q of ["(prefers-reduced-motion: reduce)", "(pointer: coarse)"]) {
    window.matchMedia(q).addEventListener("change", sync);
  }
  document.addEventListener("visibilitychange", sync);
  sync();
}

function register(el: HTMLElement, opts: Options) {
  startPointer();
  const e: Entry = { el, magnetic: !!opts.magnetic, visible: false, touched: false };
  entries.set(el, e);
  io?.observe(el);
  return () => {
    io?.unobserve(el);
    resetEntry(e);
    entries.delete(el);
  };
}

/** Registers an element to receive local light coordinates (and optional magnetic pull). */
export function usePointerLight(ref: RefObject<HTMLElement | null>, opts: Options = {}) {
  const magnetic = !!opts.magnetic;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return register(el, { magnetic });
  }, [ref, magnetic]);
}

/** Mount once (layout) so --mx/--my run even on pages with no registered elements. */
export function PointerRoot() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    cursor = ref.current;
    startPointer();
    return () => { cursor = null; };
  }, []);
  return <div ref={ref} className="cursor-label" aria-hidden="true" hidden />;
}
