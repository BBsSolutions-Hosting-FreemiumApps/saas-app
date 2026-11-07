import { PLANS } from "@/lib/stripe/plans";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Subtle background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-gradient-to-b from-neutral-100 to-transparent dark:from-neutral-900"
      />

      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 pb-20 pt-24 text-center sm:px-6 sm:pt-32">
        <span className="mb-6 inline-flex items-center rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
          Automations for SMBs · Set up in minutes
        </span>

        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
          Your back office, on autopilot.
        </h1>

        <p className="mt-6 max-w-xl text-lg text-neutral-600 dark:text-neutral-400">
          {siteConfig.name} runs the follow-ups, replies, and reports your
          team never gets to — so you spend time on customers, not busywork.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="/api/checkout?plan=trial"
            className="w-full rounded-full bg-foreground px-8 py-3 text-center text-sm font-semibold text-background transition hover:opacity-80 sm:w-auto"
          >
            Start 14-Day Trial — €{PLANS.trial.priceEur}
          </a>
          <a
            href="/#pricing"
            className="w-full rounded-full border border-neutral-300 px-8 py-3 text-center text-sm font-semibold transition hover:bg-neutral-100 sm:w-auto dark:border-neutral-700 dark:hover:bg-neutral-900"
          >
            View pricing
          </a>
        </div>

        <p className="mt-4 text-xs text-neutral-500">
          One-time payment · All three automations included · No card on file
          afterwards
        </p>
      </div>
    </section>
  );
}
