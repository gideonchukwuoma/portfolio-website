import type { CaseStudyMeta, Shot } from "../types";

type Screen = [id: string, caption: string, hasDark?: boolean];

function screens(app: Shot["app"], entries: Screen[]): Shot[] {
  return entries.map(([id, alt, hasDark]) => ({ app, id, alt, darkId: hasDark ? `${id}_dark` : undefined }));
}

/** Publish reviewed screens only. A theme pair shares one gallery position. */
export const projectScreenshots: Partial<Record<CaseStudyMeta["slug"], Shot[]>> = {
  payecards: [
    ...screens("payecards", [
      ["01_onboarding", "Payecards introduction", true],
      ["01_onboarding_2", "Multi-currency accounts", true],
      ["01_onboarding_3", "Crypto features", true],
      ["01_onboarding_4", "Virtual and physical cards introduction", true],
      ["01_onboarding_5", "International transfers introduction"],
      ["02_home", "Payecards dashboard", true],
      ["03_main_wallet", "Multi-currency wallet", true],
      ["04_transfer_enter_amount", "Transfer amount", true],
      ["05_transfer_preview", "Transfer review", true],
      ["06_success_screen", "Transfer confirmation", true],
      ["07_cards", "Card management", true],
      ["08_buy_and_sell_crypto", "Buy crypto", true],
    ]),
    ...screens("payecards-business", [
      ["00_onboarding_1", "Payecards Business introduction"],
      ["00_onboarding_2", "Business banking introduction"],
      ["00_onboarding_3", "Accepting payments"],
      ["00_onboarding_4", "Team cards"],
      ["00_onboarding_5", "Paying suppliers"],
      ["00_onboarding_6", "Business crypto"],
      ["00_onboarding_7", "QR payments"],
      ["00_onboarding_8", "Payroll introduction"],
      ["01_home", "Business dashboard", true],
      ["02_gateway", "Business gateway"],
      ["06_payroll_management", "Payroll management", true],
    ]),
  ],
  benji: [
    ...screens("benji", [
      ["01", "Benji storefront"],
      ["02", "Shopping home"],
      ["03", "Shopping cart"],
      ["04", "Shopping region"],
      ["06", "Checkout summary"],
      ["07", "Package delivery form"],
    ]),
    ...screens("benji-vendor", [
      ["03", "Create a vendor business"],
      ["04", "Vendor package form"],
      ["06", "Vendor profile menu"],
    ]),
    ...screens("benji-rider", [
      ["03", "Completed rider orders"],
      ["05", "Rider settings"],
    ]),
    ...screens("benji-crm", [
      ["01", "CRM dashboard"],
      ["05", "Create a business in CRM"],
      ["06", "Add a product in CRM"],
      ["07", "CRM package form"],
      ["08", "CRM settings"],
    ]),
  ],
  wisperia: screens("wisperia", [
    ["01_onboarding", "Wisperia introduction"],
    ["01b_onboarding_slide2", "Saving quotes introduction"],
    ["01c_onboarding_slide3", "Sharing quotes introduction"],
    ["02_home", "Daily quote and calendar", true],
    ["03_discover", "Discover quotes", true],
    ["04_sort_filter", "Sort and filter", true],
    ["05_favorites", "Saved favorites", true],
    ["06_settings", "Wisperia settings", true],
  ]),
};
