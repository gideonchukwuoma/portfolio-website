"use client";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { usePointerLight } from "@/lib/pointer";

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
};

export function Button({ href, children, variant = "primary", magnetic = false, arrow = false, className = "", external }: Props) {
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
  return (
    <Link ref={ref} href={href} className={cls}>
      {inner}
    </Link>
  );
}
