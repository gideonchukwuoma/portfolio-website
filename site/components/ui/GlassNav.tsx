"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePointerLight } from "@/lib/pointer";
import { ThemeToggle } from "./ThemeToggle";

const primary = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

/** The full index (mobile menu). Sections that aren't rendered (e.g. empty Certifications) are skipped at open time. */
const index = [
  { href: "/#work", label: "Work", id: "work" },
  { href: "/#experience", label: "Experience", id: "experience" },
  { href: "/#education", label: "Education", id: "education" },
  { href: "/#skills", label: "Skills", id: "skills" },
  { href: "/#certifications", label: "Certifications", id: "certifications" },
  { href: "/#projects", label: "Projects", id: "projects" },
  { href: "/#about", label: "About", id: "about" },
  { href: "/#testimonials", label: "Testimonials", id: "testimonials" },
  { href: "/#contact", label: "Contact", id: "contact" },
];

export function GlassNav({ email, name }: { email: string; name: string }) {
  const [condensed, setCondensed] = useState(false);
  const [open, setOpen] = useState(false);
  const [available, setAvailable] = useState<string[] | null>(null);
  const pill = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  usePointerLight(pill);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setCondensed(window.scrollY > 32);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function openMenu() {
    setAvailable(index.filter((i) => document.getElementById(i.id) || location.pathname !== "/").map((i) => i.id));
    setOpen(true);
    dialog.current?.showModal(); // modal: the rest of the page is inert (focus stays inside), Escape closes
    document.documentElement.style.overflow = "hidden";
  }
  function closeMenu() {
    dialog.current?.close();
  }

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onClose = () => {
      setOpen(false);
      document.documentElement.style.overflow = "";
      opener.current?.focus(); // restore focus to the menu button
    };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  // Close the menu if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const fn = () => mq.matches && dialog.current?.open && dialog.current.close();
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);

  const items = index.filter((i) => !available || available.includes(i.id) || i.id === "work" || i.id === "contact");

  return (
    <header className="no-print pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:pt-4">
      <div
        ref={pill}
        data-condensed={condensed || undefined}
        className={`glass glass-specular pointer-events-auto flex w-full items-center justify-between gap-2 rounded-full transition-[max-width,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          condensed ? "max-w-[860px] py-1.5 pl-5 pr-1.5" : "max-w-[1120px] py-2 pl-6 pr-2"
        }`}
      >
        <Link href="/" className="flex min-h-11 items-center whitespace-nowrap font-semibold tracking-tight">
          {name}
        </Link>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {primary.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-11 items-center rounded-full px-3.5 text-[0.9375rem] text-content transition-colors hover:text-accent"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <a href={`mailto:${email}`} className="btn btn-primary hidden min-h-10 px-4 text-[0.9375rem] md:inline-flex">
            Email me
          </a>
          <button
            ref={opener}
            type="button"
            onClick={openMenu}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="site-menu"
            className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-medium md:hidden"
          >
            Menu
          </button>
        </div>
      </div>

      <dialog
        ref={dialog}
        id="site-menu"
        aria-label="Site index"
        className="glass menu-sheet pointer-events-auto m-0 h-dvh max-h-none w-screen max-w-none p-0 text-content backdrop:bg-transparent open:flex open:flex-col"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) closeMenu();
        }}
        onKeyDown={(e) => {
          // Trap focus: the modal dialog makes the page inert, but Tab can still reach browser chrome.
          if (e.key !== "Tab") return;
          const f = Array.from(
            e.currentTarget.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
          );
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
        <div className="flex items-center justify-between px-6 pt-5">
          <span className="font-semibold">{name}</span>
          <button type="button" onClick={closeMenu} className="inline-flex min-h-11 items-center rounded-full px-4 font-medium" autoFocus>
            Close
          </button>
        </div>
        <nav aria-label="Site index" className="flex-1 overflow-y-auto px-6 pb-10 pt-8">
          <ul className="space-y-1">
            {items.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="flex min-h-12 items-baseline py-1">
                  <span className="text-[2rem] font-semibold leading-tight tracking-tight">{l.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <a href={`mailto:${email}`} className="btn btn-primary mt-10 w-full">
            Email me
          </a>
        </nav>
      </dialog>
    </header>
  );
}
