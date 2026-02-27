export const PLANS = {
  free: {
    name: "Free",
    monthlyLimit: 3,
    countries: ["gdpr", "uk-dpa-2018"] as string[] | "all",
    exportFormats: ["copy"] as string[],
    savedDrafts: 0,
    watermark: true,
    teamSeats: 0,
    prices: { INR: 0, USD: 0, EUR: 0, GBP: 0 },
    stripe: { INR: null, USD: null, EUR: null, GBP: null } as Record<Currency, string | null>,
    features: [
      "GDPR + UK DPA only",
      "3 policy generations/month",
      "Copy export only",
      "Watermarked output",
    ],
    notIncluded: ["All 10 countries/frameworks", "PDF/DOC export", "Saved drafts", "No watermark"],
  },
  starter: {
    name: "Starter",
    monthlyLimit: 15,
    countries: "all" as string[] | "all",
    exportFormats: ["copy", "txt"] as string[],
    savedDrafts: 3,
    watermark: false,
    teamSeats: 0,
    prices: { INR: 999, USD: 12, EUR: 11, GBP: 10 },
    stripe: {
      INR: "https://buy.stripe.com/placeholder-starter-inr",
      USD: "https://buy.stripe.com/placeholder-starter-usd",
      EUR: "https://buy.stripe.com/placeholder-starter-eur",
      GBP: "https://buy.stripe.com/placeholder-starter-gbp",
    } as Record<Currency, string | null>,
    features: [
      "All 10 countries/frameworks",
      "15 generations/month",
      "Copy + .txt export",
      "3 saved drafts",
      "No watermark",
    ],
    notIncluded: [],
  },
  professional: {
    name: "Professional",
    monthlyLimit: Infinity,
    countries: "all" as string[] | "all",
    exportFormats: ["copy", "txt", "pdf", "doc"] as string[],
    savedDrafts: Infinity,
    watermark: false,
    teamSeats: 0,
    prices: { INR: 2499, USD: 29, EUR: 27, GBP: 24 },
    stripe: {
      INR: "https://buy.stripe.com/placeholder-pro-inr",
      USD: "https://buy.stripe.com/placeholder-pro-usd",
      EUR: "https://buy.stripe.com/placeholder-pro-eur",
      GBP: "https://buy.stripe.com/placeholder-pro-gbp",
    } as Record<Currency, string | null>,
    features: [
      "All 10 countries/frameworks",
      "Unlimited generations",
      "All export formats (PDF/DOC/TXT)",
      "Unlimited saved drafts",
      "No watermark",
    ],
    notIncluded: [],
  },
  team: {
    name: "Team",
    monthlyLimit: Infinity,
    countries: "all" as string[] | "all",
    exportFormats: ["copy", "txt", "pdf", "doc"] as string[],
    savedDrafts: Infinity,
    watermark: false,
    teamSeats: 5,
    prices: { INR: 6999, USD: 79, EUR: 73, GBP: 65 },
    stripe: {
      INR: "https://buy.stripe.com/placeholder-team-inr",
      USD: "https://buy.stripe.com/placeholder-team-usd",
      EUR: "https://buy.stripe.com/placeholder-team-eur",
      GBP: "https://buy.stripe.com/placeholder-team-gbp",
    } as Record<Currency, string | null>,
    features: [
      "Everything in Professional",
      "5 team seats",
      "Team management dashboard",
      "Shared policy library",
    ],
    notIncluded: [],
  },
  enterprise: {
    name: "Enterprise",
    monthlyLimit: Infinity,
    countries: "all" as string[] | "all",
    exportFormats: ["copy", "txt", "pdf", "doc"] as string[],
    savedDrafts: Infinity,
    watermark: false,
    teamSeats: Infinity,
    prices: { INR: 19999, USD: 199, EUR: 183, GBP: 163 },
    stripe: {
      INR: "https://buy.stripe.com/placeholder-enterprise-inr",
      USD: "https://buy.stripe.com/placeholder-enterprise-usd",
      EUR: "https://buy.stripe.com/placeholder-enterprise-eur",
      GBP: "https://buy.stripe.com/placeholder-enterprise-gbp",
    } as Record<Currency, string | null>,
    features: [
      "Everything in Team",
      "Unlimited team seats",
      "Priority support",
      "API access",
      "White-label export",
      "Custom compliance modules",
    ],
    notIncluded: [],
  },
} as const;

export type PlanTier = keyof typeof PLANS;
export type Currency = "INR" | "USD" | "EUR" | "GBP";

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  INR: "₹",
  USD: "$",
  EUR: "€",
  GBP: "£",
};

export const CURRENCY_LABELS: Record<Currency, string> = {
  INR: "INR",
  USD: "USD",
  EUR: "EUR",
  GBP: "GBP",
};

export const CURRENCY_FLAGS: Record<Currency, string> = {
  INR: "🇮🇳",
  USD: "🇺🇸",
  EUR: "🇪🇺",
  GBP: "🇬🇧",
};

export function detectCurrency(): Currency {
  const locale = navigator.language || "en-US";
  if (locale.includes("en-IN") || locale.startsWith("hi")) return "INR";
  if (locale.includes("en-GB")) return "GBP";
  const euroLocales = ["de", "fr", "es", "it", "nl", "pt", "pl", "sv", "da", "fi", "no"];
  if (euroLocales.some((l) => locale.startsWith(l))) return "EUR";
  return "USD";
}

export const PLAN_ORDER: PlanTier[] = ["free", "starter", "professional", "team", "enterprise"];

export function getPlanRank(tier: PlanTier): number {
  return PLAN_ORDER.indexOf(tier);
}

export function getPlansAbove(tier: PlanTier): PlanTier[] {
  const rank = getPlanRank(tier);
  return PLAN_ORDER.filter((_, i) => i > rank);
}

export const PLAN_BADGE_STYLES: Record<PlanTier, string> = {
  free: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  starter: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  professional: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300",
  team: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
  enterprise: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
};
