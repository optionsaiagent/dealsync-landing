// Single source of truth for every price shown on the landing site:
// the homepage pricing cards, the /pricing page, and the JSON-LD offers.
// public/llms.txt is a static file and carries the same numbers by hand —
// change it in the same commit as this file.
//
// IMPORTANT: these must match the live Stripe prices behind
// STRIPE_PRICE_SOLO / STRIPE_PRICE_SOLO_ANNUAL on Railway. Change Stripe
// and Railway FIRST, then these numbers, so nobody is ever shown a lower
// price than checkout charges.
export const PRICING = {
  soloMonthly: 19.95,
  soloAnnual: 199,
  trialDays: 30,
  validUntil: "2027-12-31",
};

// "$49" for whole dollars, "$19.95" otherwise.
export const fmtPrice = (n) => "$" + (Number.isInteger(n) ? String(n) : n.toFixed(2));

// What the annual plan saves against twelve monthly payments, whole dollars.
export const ANNUAL_SAVINGS = Math.round(PRICING.soloMonthly * 12 - PRICING.soloAnnual);
