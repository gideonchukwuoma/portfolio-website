/**
 * "Buy me a drink" support options, shown in the popup from the floating button.
 *
 * Fill in the TODO: values. Anything that still holds a TODO: value is hidden in production
 * (a wallet, or a card link), so a half-filled entry never goes live. Bank transfer has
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
  paypal: { email: string } | null;
  card: CardLink | null;
};

export const support: Support = {
  title: "Buy me a drink",
  blurb: "If something I built or wrote helped you, a drink keeps me going. Any amount is appreciated. Thank you!",
  bank: {
    text: "Prefer a bank transfer, in naira (NGN) or dollars (USD)? Email me and I'll send the account details.",
    subject: "Buy you a drink: bank details",
  },
  crypto: [
    // One entry per coin and network. Addresses checksum-verified Dec 7, 2026.
    { coin: "USDT", network: "TRON (TRC-20)", address: "TAZvqFngDQ4mMYvxfsrMvEwc62hPyba7Vk" },
    { coin: "BTC", network: "Bitcoin", address: "1GV7G3mrCkttuU3RHj45Ek8RrmfEUV6sZN" },
  ],
  paypal: { email: "egideonchuks@gmail.com" },
  card: null, // Stripe removed (Dec 7). Set { label, href, note } to bring a Card tab back.
};
