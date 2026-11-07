import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 py-10 dark:border-neutral-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <p className="text-sm text-neutral-500">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
        <nav className="flex gap-6 text-sm text-neutral-500">
          <a href="/#features" className="hover:text-foreground">
            Features
          </a>
          <a href="/#pricing" className="hover:text-foreground">
            Pricing
          </a>
          <a
            href="/api/checkout?plan=trial"
            className="hover:text-foreground"
          >
            Trial
          </a>
        </nav>
      </div>
    </footer>
  );
}
