"use client";

import { useEffect, useState } from "react";

/**
 * Floating "Buy me a malt" tip link. Bottom-right, opposite the back-to-top control.
 * Appears after the first screen (same rule as back-to-top) so it never sits on the hero.
 * Styled from Gideon's buymeamalt.com embed. Icon-only square on phones; the embed's text button from md up.
 * On hover-capable screens from md up, hovering or focusing it shows the buymeamalt QR code above it.
 */
export function BuyMalt({ href }: { href: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setShow(window.scrollY >= window.innerHeight);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="buy-malt-wrap no-print" data-show={show || undefined}>
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Buy me a malt (opens in a new tab)"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      className="buy-malt"
    >
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true" className="buy-malt-icon">
        {/* A malt bottle: cap, neck, shoulder, body, label band. */}
        <path d="M10.5 2.75h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path
          d="M11 2.75v3.1c0 .9-.4 1.6-1.1 2.2C8.9 8.9 8.5 9.9 8.5 11v8.5a1.75 1.75 0 0 0 1.75 1.75h3.5a1.75 1.75 0 0 0 1.75-1.75V11c0-1.1-.4-2.1-1.4-2.95-.7-.6-1.1-1.3-1.1-2.2v-3.1"
          stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"
        />
        <path d="M8.5 13h7v4.5h-7z" fill="currentColor" opacity="0.35" />
      </svg>
      <span className="buy-malt-label">Buy me a malt</span>
    </a>
    {/* Desktop hover/focus only: scan with a phone. Decorative, since the link above does the same job. */}
    <div className="buy-malt-qr" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- 1 KB palette PNG; next/image adds nothing here */}
      <img src="/support/buymeamalt-qr.png" width={144} height={144} alt="" loading="lazy" decoding="async" />
      <p>Scan to buy me a malt</p>
    </div>
    </div>
  );
}
