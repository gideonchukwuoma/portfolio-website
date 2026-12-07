/**
 * "Buy me a malt" support options, shown in the popup from the floating button.
 *
 * Fill in the TODO: values. Anything that still holds a TODO: value is hidden in production
 * (a wallet, or the Stripe link), so a half-filled entry never goes live. Bank transfer has
 * no TODO (it's an email request), so the button always has at least that option.
 *
 * Keep this file to details you are happy to publish: whatever is here ships to every visitor.
 * No bank account numbers here, by design: visitors email for them.
 */

export type CryptoWallet = {
  coin: "USDT" | "USDC" | "PYUSD" | "BTC" | "ETH";
  network: string;
  address: string;
  /** Exchange deposit tag. Shown as its own copy field with a "required" warning. */
  memo?: string;
  /** Extra warning under the address. */
  note?: string;
};
export type CardLink = { label: string; href: string; note?: string };

export type Support = {
  title: string;
  blurb: string;
  bank: { text: string; subject: string };
  crypto: CryptoWallet[];
  card: CardLink | null;
};

export const support: Support = {
  title: "Buy me a malt",
  blurb: "If something I built or wrote helped you, a malt keeps me going. Any amount is appreciated. Thank you!",
  bank: {
    text: "Prefer a bank transfer, in naira (NGN) or dollars (USD)? Email me and I'll send the account details.",
    subject: "Buy you a malt: bank details",
  },
  crypto: [
    // One entry per coin and network. Addresses checksum-verified Dec 7, 2026 (the EVM address is
    // lowercase, so it has no EIP-55 checksum; double-check it against Bybit).
    { coin: "USDT", network: "TRON (TRC-20)", address: "TAZvqFngDQ4mMYvxfsrMvEwc62hPyba7Vk" },
    { coin: "USDC", network: "Ethereum (ERC-20)", address: "0x13342efb007cc4e398b944c985a3238700a14216" },
    {
      coin: "PYUSD",
      network: "Stellar",
      address: "GCXPII64QUQV7UL3N47ZTOSTGREN2ARLEWGNVLIJM7USUUKO736MYN3F",
      memo: "1013507745",
    },
    { coin: "BTC", network: "Bitcoin", address: "1GV7G3mrCkttuU3RHj45Ek8RrmfEUV6sZN" },
    { coin: "ETH", network: "Ethereum", address: "0x13342efb007cc4e398b944c985a3238700a14216" },
  ],
  card: {
    label: "Pay with Stripe",
    href: "TODO: Stripe Payment Link (https://buy.stripe.com/...)",
    note: "Card, Apple Pay or Google Pay, through Stripe's secure checkout. Opens in a new tab.",
  },
};
