import QRCode from "qrcode";
import { support } from "@/content/support";
import { isTodo } from "@/lib/todo";
import { BuyMalt, type Wallet } from "./BuyMalt";

const live = process.env.NODE_ENV === "production";
/** In production, anything still marked TODO: is dropped. In development it shows, so you can see the layout. */
const ready = (v: string) => !live || !isTodo(v);

/** Server side: filters the options and renders each wallet's QR code to SVG at build time. */
export async function Support({ email }: { email: string }) {
  const wallets: Wallet[] = await Promise.all(
    support.crypto
      .filter((w) => ready(w.address) && ready(w.network))
      .map(async (w) => ({
        ...w,
        qr: await QRCode.toString(w.address, {
          type: "svg",
          margin: 1,
          errorCorrectionLevel: "M",
          color: { dark: "#1d1d1fff", light: "#ffffffff" },
        }),
      }))
  );

  const card = support.card && ready(support.card.href) ? support.card : null;
  const paypal = support.paypal && ready(support.paypal.email) ? support.paypal : null;

  return (
    <BuyMalt title={support.title} blurb={support.blurb} bank={support.bank} wallets={wallets} card={card} paypal={paypal} email={email} />
  );
}
