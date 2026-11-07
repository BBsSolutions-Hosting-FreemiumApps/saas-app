"use client";

import { PLANS, type PlanId } from "@/lib/stripe/plans";

const ORDER: PlanId[] = ["starter", "pro", "business"];

export function PricingTable() {
  async function startCheckout(planId: PlanId) {
    // Stub: wired to POST /api/checkout later; adjust flow as needed.
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ planId }),
    });
    const data = (await res.json()) as { url?: string };
    if (data.url) window.location.href = data.url;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-3">
      {ORDER.map((planId) => {
        const plan = PLANS[planId];
        return (
          <div
            key={plan.id}
            className="flex flex-col rounded-lg border border-neutral-200 p-6 dark:border-neutral-800"
          >
            <h3 className="text-lg font-semibold">{plan.name}</h3>
            <p className="mt-2 text-3xl font-bold">
              €{plan.priceEur}
              <span className="text-sm font-normal text-neutral-500">
                {" "}
                / quarter
              </span>
            </p>
            <button
              onClick={() => startCheckout(plan.id)}
              className="mt-6 rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-80"
            >
              Subscribe
            </button>
          </div>
        );
      })}
    </div>
  );
}
