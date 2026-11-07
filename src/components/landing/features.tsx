"use client";

import { useState } from "react";

const FEATURES = [
  {
    id: "email-replier",
    title: "Email Replier",
    tagline: "Gmail AI draft responder",
    description:
      "AI drafts on-brand replies to your Gmail inbox. You approve, it sends — inbox zero without the typing.",
    bullets: ["Works inside Gmail", "Drafts in your tone of voice", "One-tap approve & send"],
    icon: EmailIcon,
  },
  {
    id: "lead-followup",
    title: "Lead Follow-up",
    tagline: "Instant lead intake & scheduling",
    description:
      "New leads are captured, qualified, and offered a calendar slot within seconds — no lead waits overnight.",
    bullets: ["Instant intake from any form", "Auto-qualified & routed", "Books straight into your calendar"],
    icon: CalendarIcon,
  },
  {
    id: "daily-reporter",
    title: "Daily Operations Reporter",
    tagline: "17:00 daily summary",
    description:
      "Every day at 17:00, a clear report of what ran, what sold, and what needs your attention lands in your inbox.",
    bullets: ["Fixed 17:00 delivery", "Sales & ops highlights", "Flags anything that needs action"],
    icon: ReportIcon,
  },
];

export function Features() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="features" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Three automations, working from day one
          </h2>
          <p className="mt-4 text-neutral-600 dark:text-neutral-400">
            Choose your workflows in the morning, read the results at 17:00.
            Pick a card to see how each one runs.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            const isActive = active === feature.id;
            return (
              <button
                key={feature.id}
                onClick={() => setActive(isActive ? null : feature.id)}
                aria-pressed={isActive}
                className={`group flex flex-col rounded-2xl border p-6 text-left transition-all duration-200 ${
                  isActive
                    ? "-translate-y-1 border-foreground shadow-lg shadow-neutral-200 dark:shadow-neutral-900"
                    : "border-neutral-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-neutral-200/50 dark:border-neutral-800 dark:hover:shadow-neutral-900/50"
                }`}
              >
                <Icon isActive={isActive} />
                <h3 className="mt-5 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-1 text-sm font-medium text-neutral-500">
                  {feature.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {feature.description}
                </p>

                <ul
                  className={`grid transition-all duration-200 ${
                    isActive
                      ? "mt-5 grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0 md:group-hover:grid-rows-[1fr] md:group-hover:opacity-100"
                  }`}
                >
                  <div className="flex flex-col gap-2 overflow-hidden">
                    {feature.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400"
                      >
                        <CheckIcon /> {bullet}
                      </li>
                    ))}
                  </div>
                </ul>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className="size-4 shrink-0 text-green-600 dark:text-green-400"
      aria-hidden
    >
      <path
        d="M3 8.5l3.5 3.5L13 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EmailIcon({ isActive }: { isActive: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`size-10 rounded-xl border p-2 transition-colors ${
        isActive
          ? "border-foreground bg-foreground text-background"
          : "border-neutral-200 bg-neutral-50 text-foreground dark:border-neutral-800 dark:bg-neutral-900"
      }`}
      aria-hidden
    >
      <path
        d="M4 6h16v12H4l-1 0V6h1zm1 1l7 5 7-5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CalendarIcon({ isActive }: { isActive: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`size-10 rounded-xl border p-2 transition-colors ${
        isActive
          ? "border-foreground bg-foreground text-background"
          : "border-neutral-200 bg-neutral-50 text-foreground dark:border-neutral-800 dark:bg-neutral-900"
      }`}
      aria-hidden
    >
      <path
        d="M5 7h14v13H5zM5 11h14M8 4v4m8-4v4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ReportIcon({ isActive }: { isActive: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`size-10 rounded-xl border p-2 transition-colors ${
        isActive
          ? "border-foreground bg-foreground text-background"
          : "border-neutral-200 bg-neutral-50 text-foreground dark:border-neutral-800 dark:bg-neutral-900"
      }`}
      aria-hidden
    >
      <path
        d="M6 19V9m6 10V5m6 14v-7M4 21h16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
