"use client";

import { signIn, signOut } from "next-auth/react";
import { useSession } from "next-auth/react";

import { siteConfig } from "@/config/site";

export function SiteHeader() {
  const { data: session } = useSession();

  return (
    <header className="border-b border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <a href="/" className="font-semibold">
          {siteConfig.name}
        </a>
        <nav className="flex items-center gap-4 text-sm">
          {session?.user ? (
            <button onClick={() => signOut()} className="hover:underline">
              Sign out
            </button>
          ) : (
            <button onClick={() => signIn("google")} className="hover:underline">
              Sign in with Google
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
