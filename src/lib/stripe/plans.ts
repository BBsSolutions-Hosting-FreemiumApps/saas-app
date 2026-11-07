import { env } from "@/lib/env";

export type PlanId = "starter" | "pro" | "business" | "trial";

export const PLANS: Record<
  PlanId,
  {
    id: PlanId;
    name: string;
    /** Quarterly (3-month) billing price in EUR. */
    priceEur: number;
    /** Stripe recurring-quarterly price ID (set per environment). */
    priceEnvKey: keyof typeof env;
  }
> = {
  starter: {
    id: "starter",
    name: "Starter",
    priceEur: 54,
    priceEnvKey: "STRIPE_PRICE_STARTER_EUR",
  },
  pro: {
    id: "pro",
    name: "Pro",
    priceEur: 99,
    priceEnvKey: "STRIPE_PRICE_PRO_EUR",
  },
  business: {
    id: "business",
    name: "Business",
    priceEur: 123,
    priceEnvKey: "STRIPE_PRICE_BUSINESS_EUR",
  },
  trial: {
    id: "trial",
    name: "Trial",
    priceEur: 14,
    priceEnvKey: "STRIPE_PRICE_TRIAL_EUR",
  },
};

export function isPlanId(value: string): value is PlanId {
  return value in PLANS;
}

export function getStripePriceId(planId: PlanId): string | null {
  return (env[PLANS[planId].priceEnvKey] as string | undefined) ?? null;
}
