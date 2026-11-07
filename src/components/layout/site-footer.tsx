import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto flex h-14 max-w-5xl items-center px-4 text-sm text-neutral-500">
        © {new Date().getFullYear()} {siteConfig.name}
      </div>
    </footer>
  );
}
