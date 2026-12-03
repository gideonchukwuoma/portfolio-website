"use client";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { usePointerLight } from "@/lib/pointer";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  external?: boolean;
  "aria-label"?: string;
};

/** Primary is magnetic (≤6px within 60px), off for touch and reduced motion via lib/pointer. */
export function Button({ href, children, variant = "primary", className = "", external, ...rest }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  usePointerLight(ref, { magnetic: variant === "primary" });
  const cls = `btn btn-${variant} ${className}`;
  const isPlain = external || href.startsWith("mailto:") || href.startsWith("http");
  if (isPlain) {
    return (
      <a
        ref={ref}
        href={href}
        className={cls}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link ref={ref} href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
