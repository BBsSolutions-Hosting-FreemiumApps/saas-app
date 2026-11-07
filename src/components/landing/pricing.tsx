import { PLANS, type PlanId } from "@/lib/stripe/plans";

const QUARTERLY: PlanId[] = ["starter", "pro", "business"];

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 border-t border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Simple quarterly pricing
          </h2>
          <p className="mt-4 text-neutral-600 dark:text-neutral-400">
            Pick the apps you need. Billed per quarter, cancel anytime — or
            take the all-access pass to try everything first.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {QUARTERLY.map((planId) => {
            const plan = PLANS[planId];
            return (
              <div
                key={plan.id}
                className="flex flex-col rounded-2xl border border-neutral-200 p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-neutral-200/50 dark:border-neutral-800 dark:hover:shadow-neutral-900/50"
              >
                <h3 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
                  {plan.name}
                </h3>
                <p className="mt-4 text-4xl font-bold">€{plan.priceEur}</p>
                <p className="mt-1 text-sm text-neutral-500">per quarter</p>
                <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400">
                  {plan.tagline}
                </p>
                <a
                  href={`/api/checkout?plan=${plan.id}`}
                  className="mt-6 rounded-full border border-neutral-300 px-4 py-2 text-center text-sm font-medium transition hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900"
                >
                  Get {plan.name}
                </a>
              </div>
            );
          })}

          {/* Trial card — highlighted */}
          <div className="relative flex flex-col rounded-2xl border-2 border-foreground p-6 lg:-my-3 lg:py-9">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-foreground px-3 py-0.5 text-xs font-semibold text-background">
              Start here
            </span>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
              {PLANS.trial.name}
            </h3>
            <p className="mt-4 text-4xl font-bold">€{PLANS.trial.priceEur}</p>
            <p className="mt-1 text-sm text-neutral-500">one-time</p>
            <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400">
              {PLANS.trial.tagline}
            </p>
            <a
              href="/api/checkout?plan=trial"
              className="mt-6 rounded-full bg-foreground px-4 py-2 text-center text-sm font-medium text-background transition hover:opacity-80"
            >
              Start Trial
            </a>
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-neutral-500">
          All prices excl. VAT · Secure checkout by Stripe · Switch plans
          anytime
        </p>
      </div>
    </section>
  );
}
