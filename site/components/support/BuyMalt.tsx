"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { CardLink, CryptoWallet, Support } from "@/content/support";

export type Wallet = CryptoWallet & { qr: string };
type Method = "bank" | "crypto" | "paypal" | "card";

type Props = {
  title: string;
  blurb: string;
  bank: Support["bank"];
  wallets: Wallet[];
  card: CardLink | null;
  paypal: { email: string } | null;
  email: string;
};

/**
 * Floating "Buy me a drink" button (bottom right, after the first screen) that opens a popup
 * with Gideon's own payment options: crypto (USDT/USDC), Stripe, and bank transfer by email.
 * Desktop: a card that scales up out of the button. Phones: a bottom sheet that slides up.
 */
export function BuyMalt({ title, blurb, bank, wallets, card, paypal, email }: Props) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);

  const methods: { key: Method; label: string }[] = [
    ...(wallets.length ? [{ key: "crypto" as const, label: "Crypto" }] : []),
    ...(paypal ? [{ key: "paypal" as const, label: "PayPal" }] : []),
    ...(card ? [{ key: "card" as const, label: "Card" }] : []),
    { key: "bank" as const, label: "Bank" },
  ];
  const [method, setMethod] = useState<Method>(methods[0]?.key ?? "bank");

  // Appear after the first screen, like back-to-top. Stay visible while the popup is open.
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

  function openDialog() {
    const d = dialog.current;
    if (!d || d.open) return;
    setOpen(true);
    d.showModal();
    document.documentElement.style.overflow = "hidden";
  }

  const visible = show || open;
  const tablist = methods.length > 1;

  return (
    <>
      <div className="buy-malt-wrap no-print" data-show={visible || undefined}>
        <button
          ref={opener}
          type="button"
          className="buy-malt"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={`${id}-dialog`}
          aria-hidden={!visible}
          tabIndex={visible ? 0 : -1}
          onClick={openDialog}
        >
          <MaltIcon />
          <span className="buy-malt-label">Buy me a drink</span>
          <span className="sr-only md:hidden">Buy me a drink</span>
        </button>
      </div>

      <dialog
        ref={dialog}
        id={`${id}-dialog`}
        className="support-dialog"
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-blurb`}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close(); // backdrop click
        }}
      >
        <div className="support-panel">
          <header className="support-head">
            <span className="support-badge" aria-hidden="true"><MaltIcon /></span>
            <div className="min-w-0">
              <h2 id={`${id}-title`} className="support-title">{title}</h2>
              <p id={`${id}-blurb`} className="support-blurb">{blurb}</p>
            </div>
            <form method="dialog">
              <button className="btn btn-secondary btn-icon" aria-label="Close">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </form>
          </header>

          {tablist ? (
            <div role="tablist" aria-label="Payment method" className="support-tabs"
              onKeyDown={(e) => {
                if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                const i = methods.findIndex((m) => m.key === method);
                const next = methods[(i + (e.key === "ArrowRight" ? 1 : -1) + methods.length) % methods.length];
                if (!next) return;
                setMethod(next.key);
                document.getElementById(`${id}-tab-${next.key}`)?.focus();
              }}
            >
              {methods.map((m) => (
                <button key={m.key} id={`${id}-tab-${m.key}`} type="button" role="tab"
                  aria-selected={method === m.key} aria-controls={`${id}-panel`}
                  tabIndex={method === m.key ? 0 : -1}
                  onClick={() => setMethod(m.key)}
                >
                  {m.label}
                </button>
              ))}
            </div>
          ) : null}

          <div id={`${id}-panel`} className="support-body" key={method}
            {...(tablist ? { role: "tabpanel", "aria-labelledby": `${id}-tab-${method}` } : {})}
          >
            {method === "bank" ? (
              <div className="support-card">
                <p className="support-text">{bank.text}</p>
                <a href={`mailto:${email}?subject=${encodeURIComponent(bank.subject)}`} className="support-pay">
                  Email me for bank details
                </a>
              </div>
            ) : null}

            {method === "crypto" ? (
              <ul className="support-wallets">
                {wallets.map((w) => (
                  <li key={`${w.coin}-${w.network}`}>
                    <div className="support-qr" aria-hidden="true" dangerouslySetInnerHTML={{ __html: w.qr }} />
                    <div className="min-w-0">
                      <p className="support-coin">{w.coin === "PYUSD" ? "PayPal USD" : w.coin} <span>{w.network}</span></p>
                      <p className="support-address font-mono">{w.address}</p>
                      <CopyButton value={w.address} what={`${w.coin} address`} label="Copy address" />
                      {w.memo ? (
                        <div className="support-memo">
                          <p><strong>Memo required:</strong> <span className="font-mono">{w.memo}</span></p>
                          <CopyButton value={w.memo} what={`${w.coin} memo`} label="Copy memo" />
                        </div>
                      ) : null}
                      <p className="support-warn">
                        Send only {w.coin} on {w.network}{w.memo ? ", with the memo" : ""}. Anything sent on another network{w.memo ? " or without the memo" : ""} is lost.
                      </p>
                      {w.note ? <p className="support-warn">{w.note}</p> : null}
                    </div>
                  </li>
                ))}
              </ul>
            ) : null}

            {method === "paypal" && paypal ? (
              <div className="support-card">
                <p className="support-text">Send any amount to my PayPal:</p>
                <p className="support-paypal">
                  <span className="font-mono">{paypal.email}</span>
                  <CopyButton value={paypal.email} what="PayPal email" label="Copy" />
                </p>
                <a href="https://www.paypal.com/myaccount/transfer/homepage/pay" target="_blank" rel="noopener noreferrer" className="support-pay">
                  Open PayPal
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <p className="support-note">Paste the email in PayPal’s “Send” page. Opens in a new tab.</p>
              </div>
            ) : null}

            {method === "card" && card ? (
              <div className="support-card">
                <a href={card.href} target="_blank" rel="noopener noreferrer" className="support-pay">
                  {card.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                {card.note ? <p className="support-note">{card.note}</p> : null}
              </div>
            ) : null}
          </div>

        </div>
      </dialog>
    </>
  );
}

function CopyButton({ value, what, label = "Copy" }: { value: string; what: string; label?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2000);
  }
  return (
    <>
      <button type="button" className="support-copy" onClick={copy} aria-label={`${label}: ${what}`}>
        {state === "copied" ? "Copied" : label}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {state === "copied" ? `${what} copied` : state === "failed" ? "Couldn't copy. Select the text instead." : ""}
      </span>
    </>
  );
}

function MaltIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true" className="buy-malt-icon">
      <path d="M10.5 2.75h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M11 2.75v3.1c0 .9-.4 1.6-1.1 2.2C8.9 8.9 8.5 9.9 8.5 11v8.5a1.75 1.75 0 0 0 1.75 1.75h3.5a1.75 1.75 0 0 0 1.75-1.75V11c0-1.1-.4-2.1-1.4-2.95-.7-.6-1.1-1.3-1.1-2.2v-3.1"
        stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"
      />
      <path d="M8.5 13h7v4.5h-7z" fill="currentColor" opacity="0.35" />
    </svg>
  );
}
