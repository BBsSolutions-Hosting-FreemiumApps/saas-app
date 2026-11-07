"use client";

import { signIn, signOut, useSession } from "next-auth/react";

import { siteConfig } from "@/config/site";
import { PLANS } from "@/lib/stripe/plans";

export function SiteHeader() {
  const { data: session } = useSession();
  const trialPrice = PLANS.trial.priceEur;

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/70 bg-background/80 backdrop-blur dark:border-neutral-800/70">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="flex size-7 items-center justify-center rounded-md bg-foreground text-sm font-bold text-background">
            A
          </span>
          {siteConfig.name}
        </a>

        {/* Links */}
        <div className="hidden items-center gap-8 text-sm text-neutral-600 md:flex dark:text-neutral-400">
          <a href="/#features" className="hover:text-foreground">
            Features
          </a>
          <a href="/#pricing" className="hover:text-foreground">
            Pricing
          </a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {session?.user ? (
            <button
              onClick={() => signOut()}
              className="text-sm text-neutral-600 hover:text-foreground dark:text-neutral-400"
            >
              Sign out
            </button>
          ) : (
            <button
              onClick={() => signIn("google")}
              className="text-sm text-neutral-600 hover:text-foreground dark:text-neutral-400"
            >
              Sign in
            </button>
          )}
          <a
            href="/api/checkout?plan=trial"
            className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition hover:opacity-80"
          >
            Start 14-Day Trial (€{trialPrice})
          </a>
        </div>
      </nav>
    </header>
  );
}
