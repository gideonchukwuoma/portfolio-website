import type { Proof } from "./types";

// Only facts that can be defended from the resume. No download counts or ratings.
export const proof: Proof[] = [
  { value: "Since 2020", label: "Shipping Flutter apps" },
  { value: "4 apps", label: "In the Benji platform" },
  { value: "2 fintech apps", label: "Payecards consumer + Business" },
  { value: "11 packages", label: "Open source on pub.dev" },
];
