"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { usePointerLight } from "@/lib/pointer";
import { ThemeToggle } from "./ThemeToggle";

const primary = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

/** The full index (mobile menu). Sections not rendered on the page (e.g. empty Certifications) are skipped. */
const index = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];
const ALWAYS = new Set(["work", "experience", "about", "contact"]);

function RollingLabel({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="nav-roll" aria-hidden="true">
        {Array.from(text, (letter, index) => (
          <span key={index} className="nav-roll-letter" style={{ "--roll-index": index } as CSSProperties}>
            <span className="nav-roll-track">
              <span>{letter === " " ? "\u00a0" : letter}</span>
              <span>{letter === " " ? "\u00a0" : letter}</span>
            </span>
          </span>
        ))}
      </span>
    </>
  );
}

export function GlassNav({ email, name }: { email: string; name: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const [available, setAvailable] = useState<Set<string> | null>(null);
  const pill = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  usePointerLight(pill);

  // Current section for aria-current (home only).
  useEffect(() => {
    if (pathname !== "/") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reset when leaving the home page
      setCurrent(null);
      return;
    }
    const els = primary.map((p) => document.getElementById(p.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  function openMenu() {
    setAvailable(new Set(index.filter((i) => ALWAYS.has(i.id) || document.getElementById(i.id)).map((i) => i.id)));
    setOpen(true);
    dialog.current?.showModal(); // the page behind becomes inert; Escape closes
    document.documentElement.style.overflow = "hidden";
  }
  const closeMenu = () => dialog.current?.close();

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onClose = () => {
      setOpen(false);
      document.documentElement.style.overflow = "";
      opener.current?.focus();
    };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const fn = () => mq.matches && dialog.current?.open && dialog.current.close();
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);

  const items = index.filter((i) => !available || available.has(i.id));
  const href = (id: string) => `/#${id}`;

  return (
    <header className="no-print pointer-events-none fixed inset-x-3 top-2 z-[var(--z-nav)] flex justify-center md:inset-x-4 md:top-4">
      <div
        ref={pill}
        className="nav-depth glass glass-specular pointer-events-auto flex w-full max-w-[1200px] items-center justify-between gap-2 rounded-full py-1 pl-5 pr-1.5 md:py-2"
      >
        <Link href="/" className="flex min-h-11 items-center whitespace-nowrap text-base font-semibold tracking-tight">
          <RollingLabel text={name} />
        </Link>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {primary.map((l) => (
              <li key={l.id}>
                <Link
                  href={href(l.id)}
                  aria-current={current === l.id ? "true" : undefined}
                  className="nav-link inline-flex min-h-11 items-center rounded-full px-3.5 text-[0.9375rem] font-medium text-content"
                >
                  <RollingLabel text={l.label} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <a href={`mailto:${email}`} className="btn btn-primary btn-pill hidden !min-h-11 px-5 md:inline-flex">
            <RollingLabel text="Email me" />
          </a>
          <button
            ref={opener}
            type="button"
            onClick={openMenu}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="site-menu"
            className="inline-flex min-h-11 min-w-11 items-center gap-2 rounded-full px-3 font-medium md:hidden"
          >
            <RollingLabel text="Menu" />
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <path d="M4 8h16M4 16h16" />
            </svg>
          </button>
        </div>
      </div>

      <dialog
        ref={dialog}
        id="site-menu"
        aria-label="Site index"
        className="menu-sheet pointer-events-auto m-0 h-dvh max-h-none w-screen max-w-none p-0 text-content backdrop:bg-transparent open:flex open:flex-col"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) closeMenu();
        }}
        onKeyDown={(e) => {
          // Explicit trap: showModal makes the page inert, but Tab could still reach browser chrome.
          if (e.key !== "Tab") return;
          const f = Array.from(e.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
          const first = f[0];
          const last = f[f.length - 1];
          if (!first || !last) return;
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }}
      >
        <div className="flex h-[68px] items-center justify-between pl-8 pr-4">
          <span className="font-semibold">{name}</span>
          <button type="button" onClick={closeMenu} className="inline-flex min-h-11 min-w-11 items-center rounded-full px-3 font-medium" autoFocus>
            <RollingLabel text="Close" />
          </button>
        </div>
        <nav aria-label="Site index" className="flex-1 overflow-y-auto px-[var(--gutter)] pb-10 pt-4">
          <ul className="border-t border-hairline">
            {items.map((l) => (
              <li key={l.id} className="border-b border-hairline">
                <Link href={href(l.id)} className="t-h2 flex min-h-16 items-center">
                  <RollingLabel text={l.label} />
                </Link>
              </li>
            ))}
          </ul>
          <a href={`mailto:${email}`} className="btn btn-primary mt-10 w-full">
            <RollingLabel text="Email me" />
          </a>
        </nav>
      </dialog>
    </header>
  );
}
