import { useState } from "react";
import { Check, X, Zap, Users, Building2, Rocket, ArrowRight, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  PLANS,
  PLAN_ORDER,
  type PlanTier,
  type Currency,
  CURRENCY_SYMBOLS,
  CURRENCY_FLAGS,
  CURRENCY_LABELS,
  detectCurrency,
} from "@/lib/planConfig";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";

interface PricingSectionProps {
  onGetStarted: () => void;
}

const PLAN_ICONS: Record<PlanTier, React.ReactNode> = {
  free: <Rocket className="h-5 w-5" />,
  starter: <Zap className="h-5 w-5" />,
  professional: <Crown className="h-5 w-5" />,
  team: <Users className="h-5 w-5" />,
  enterprise: <Building2 className="h-5 w-5" />,
};

const PLAN_COLORS: Record<
  PlanTier,
  { bg: string; border: string; badge: string; icon: string; button: string }
> = {
  free: {
    bg: "bg-card",
    border: "border-border/60",
    badge: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
    icon: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
    button: "variant-outline",
  },
  starter: {
    bg: "bg-card",
    border: "border-blue-200 dark:border-blue-800/60",
    badge: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
    icon: "bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400",
    button: "variant-default",
  },
  professional: {
    bg: "bg-primary/5 dark:bg-primary/10",
    border: "border-primary/40",
    badge: "bg-primary text-primary-foreground",
    icon: "bg-primary/10 text-primary",
    button: "variant-default",
  },
  team: {
    bg: "bg-card",
    border: "border-purple-200 dark:border-purple-800/60",
    badge: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
    icon: "bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-400",
    button: "variant-default",
  },
  enterprise: {
    bg: "bg-card",
    border: "border-amber-200 dark:border-amber-800/60",
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
    icon: "bg-amber-100 text-amber-600 dark:bg-amber-900 dark:text-amber-400",
    button: "variant-default",
  },
};

interface ComparisonRow {
  label: string;
  values: Record<PlanTier, string | boolean>;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    label: "Policy generations/month",
    values: {
      free: "3",
      starter: "15",
      professional: "Unlimited",
      team: "Unlimited",
      enterprise: "Unlimited",
    },
  },
  {
    label: "Countries/frameworks",
    values: { free: "2", starter: "6", professional: "6", team: "6", enterprise: "6" },
  },
  {
    label: "Export formats",
    values: {
      free: "Copy only",
      starter: "Copy + TXT",
      professional: "All (PDF/DOC/TXT)",
      team: "All",
      enterprise: "All",
    },
  },
  {
    label: "Saved drafts",
    values: {
      free: false,
      starter: "3",
      professional: "Unlimited",
      team: "Unlimited",
      enterprise: "Unlimited",
    },
  },
  {
    label: "Watermark on output",
    values: {
      free: true,
      starter: false,
      professional: false,
      team: false,
      enterprise: false,
    },
  },
  {
    label: "Team seats",
    values: { free: false, starter: false, professional: false, team: "5", enterprise: "Unlimited" },
  },
  {
    label: "Priority support",
    values: {
      free: false,
      starter: false,
      professional: false,
      team: false,
      enterprise: true,
    },
  },
  {
    label: "API access",
    values: {
      free: false,
      starter: false,
      professional: false,
      team: false,
      enterprise: true,
    },
  },
];

function renderCellValue(val: string | boolean): React.ReactNode {
  if (val === true) return <Check className="h-4 w-4 text-success mx-auto" />;
  if (val === false) return <X className="h-4 w-4 text-muted-foreground/40 mx-auto" />;
  return <span className="text-xs font-medium">{val}</span>;
}

function formatPrice(price: number, currency: Currency): string {
  if (price === 0) return "Free";
  const symbol = CURRENCY_SYMBOLS[currency];
  return `${symbol}${price.toLocaleString()}`;
}

export function PricingSection({ onGetStarted }: PricingSectionProps) {
  const [currency, setCurrency] = useState<Currency>(() => detectCurrency());
  const { identity, login } = useInternetIdentity();
  const isLoggedIn = !!identity && !identity.getPrincipal().isAnonymous();

  const handlePlanCTA = (tier: PlanTier) => {
    if (tier === "free") {
      if (isLoggedIn) {
        onGetStarted();
      } else {
        login();
      }
      return;
    }

    const stripeUrl = PLANS[tier].stripe[currency];
    if (stripeUrl) {
      if (!isLoggedIn) {
        login();
        return;
      }
      window.open(stripeUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section id="pricing" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-10">
          <Badge variant="secondary" className="mb-4 text-xs px-3 py-1">
            Simple Pricing
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Simple, Transparent <span className="text-primary">Pricing</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Start free. Upgrade when you need more. No hidden fees, cancel anytime.
          </p>
        </div>

        {/* Currency switcher */}
        <div className="flex items-center justify-center gap-2 mb-10">
          <span className="text-xs text-muted-foreground mr-1">Currency:</span>
          {(["INR", "USD", "EUR", "GBP"] as Currency[]).map((cur) => (
            <button
              key={cur}
              type="button"
              onClick={() => setCurrency(cur)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${
                currency === cur
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-card text-muted-foreground border-border/60 hover:border-primary/40 hover:text-foreground"
              }`}
            >
              <span>{CURRENCY_FLAGS[cur]}</span>
              <span>{CURRENCY_LABELS[cur]}</span>
            </button>
          ))}
        </div>

        {/* Plan cards */}
        <div         className="flex gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-5 md:overflow-visible scrollbar-thin -mx-4 px-4 md:mx-0 md:px-0">
          {PLAN_ORDER.map((tier) => {
            const plan = PLANS[tier];
            const colors = PLAN_COLORS[tier];
            const isPopular = tier === "professional";
            const price = plan.prices[currency];

            return (
              <div
                key={tier}
                className={`relative shrink-0 w-64 md:w-auto rounded-2xl border-2 ${colors.border} ${colors.bg} flex flex-col overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-brand`}
              >
                {isPopular && (
                  <div className="absolute top-0 left-0 right-0 bg-primary text-primary-foreground text-xs font-bold text-center py-1.5 tracking-wide">
                    MOST POPULAR
                  </div>
                )}

                <div className={`p-5 ${isPopular ? "pt-10" : ""}`}>
                  <div className="flex items-center gap-2.5 mb-4">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${colors.icon}`}
                    >
                      {PLAN_ICONS[tier]}
                    </div>
                    <div>
                      <div className="font-bold text-sm">{plan.name}</div>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors.badge}`}
                      >
                        {tier === "free" ? "Free forever" : "Per year"}
                      </span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-4">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-extrabold">
                        {formatPrice(price, currency)}
                      </span>
                      {price > 0 && (
                        <span className="text-muted-foreground text-sm">/year</span>
                      )}
                    </div>
                    {price > 0 && (
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {CURRENCY_SYMBOLS[currency]}
                        {(price / 12).toFixed(0)}/month billed annually
                      </p>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-2 mb-5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-xs">
                        <Check className="h-3.5 w-3.5 text-success shrink-0 mt-0.5" />
                        <span className="text-foreground/80">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Button
                    className="w-full gap-1.5"
                    size="sm"
                    variant={isPopular ? "default" : tier === "free" ? "outline" : "default"}
                    onClick={() => handlePlanCTA(tier)}
                  >
                    {tier === "free" ? (
                      isLoggedIn ? (
                        "Open Generator"
                      ) : (
                        "Start Free"
                      )
                    ) : (
                      <>
                        Get Started
                        <ArrowRight className="h-3.5 w-3.5" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust line */}
        <p className="text-center text-xs text-muted-foreground mt-6">
          Prices shown in {CURRENCY_LABELS[currency]}. Secure payment via Stripe. Cancel anytime.
        </p>

        {/* Feature comparison table */}
        <div className="mt-14">
          <h3 className="text-xl font-bold text-center mb-6">Full Feature Comparison</h3>
          <div className="overflow-x-auto rounded-xl border border-border/60 shadow-xs scrollbar-thin">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b border-border/60 bg-muted/40">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground w-48">
                    Feature
                  </th>
                  {PLAN_ORDER.map((tier) => (
                    <th
                      key={tier}
                      className={`text-center px-4 py-3 text-xs font-semibold ${
                        tier === "professional" ? "text-primary" : "text-muted-foreground"
                      }`}
                    >
                      {PLANS[tier].name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr
                    key={row.label}
                    className={`border-b border-border/40 ${idx % 2 === 0 ? "bg-background" : "bg-muted/20"}`}
                  >
                    <td className="px-4 py-3 text-xs font-medium">{row.label}</td>
                    {PLAN_ORDER.map((tier) => (
                      <td key={tier} className="px-4 py-3 text-center">
                        {renderCellValue(row.values[tier])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
