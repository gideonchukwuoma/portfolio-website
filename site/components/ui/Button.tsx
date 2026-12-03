"use client";
import Link from "next/link";
import { useRef, type MouseEvent, type ReactNode } from "react";
import { usePointerLight } from "@/lib/pointer";
import { scrollToAnchor } from "@/lib/scroll-fx";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  /** Hero "Email me" and the Contact CTA only (SPEC §3). Off for touch and reduced motion via lib/pointer. */
  magnetic?: boolean;
  /** Trailing "→" that nudges on hover (secondary buttons). */
  arrow?: boolean;
  className?: string;
  external?: boolean;
  slowScroll?: boolean;
};

export function Button({ href, children, variant = "primary", magnetic = false, arrow = false, className = "", external, slowScroll = false }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  usePointerLight(ref, { magnetic });
  const cls = `btn btn-${variant} ${className}`;
  const inner = (
    <span className="btn-label">
      {children}
      {arrow ? (
        <span className="btn-arrow" aria-hidden="true">
          →
        </span>
      ) : null}
    </span>
  );
  if (external || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a ref={ref} href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  function onAnchorClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    event.preventDefault();
    // The custom timing replaces Lenis's default window-level anchor handler.
    event.stopPropagation();
    scrollToAnchor(target, href);
  }

  return (
    <Link ref={ref} href={href} className={cls} onClick={slowScroll && href.startsWith("#") ? onAnchorClick : undefined}>
      {inner}
    </Link>
  );
}
