# SaaS Boilerplate (Next.js App Router + TypeScript)

Minimal, clean boilerplate intended for later refactoring.

## Stack

| Concern    | Choice                                  |
| ---------- | --------------------------------------- |
| Framework  | Next.js 15 (App Router, TypeScript)     |
| Styling    | Tailwind CSS v4                         |
| ORM        | Drizzle ORM (PostgreSQL, `pg` pool)      |
| Auth       | Auth.js v5 (NextAuth) with Google       |
| Payments   | Stripe Checkout (quarterly billing)    |
| Deployment | Dockerfile (standalone) for Coolify VPS |

## Folder architecture

![Preview](preview.png)



```
src/
  app/                  # routes (App Router)
    api/
      auth/[...nextauth]/   # Auth.js handlers
      checkout/             # Stripe Checkout session stub
    billing/success/        # post-payment stub page
    layout.tsx  page.tsx  globals.css
  components/
    layout/             # header, footer
    pricing/            # pricing table
  config/               # site config
  db/                   # drizzle client + schema (users, subscriptions, usage_logs)
  lib/
    auth.ts             # NextAuth config
    env.ts              # env accessors
    stripe/             # stripe client + plan definitions
```

## Plans (quarterly)

- 1 App — €54 / quarter
- 2 Apps — €99 / quarter
- 3 Apps — €123 / quarter
- 14-Day All-Access Pass — €14 one-time

Each plan maps to a Stripe price ID via env vars (recurring quarterly for
the app plans, one-time for the trial pass).

## Local development

```bash
cp .env.example .env.local   # fill in values
npm install
npm run db:push              # sync schema placeholders to your Postgres
npm run dev
```

## Database

```bash
npm run db:generate   # generate SQL migrations into ./drizzle
npm run db:migrate     # apply migrations
npm run db:push        # push schema directly (dev)
npm run db:studio      # Drizzle Studio
```

## Deploy on Coolify

1. Point Coolify at this repo — it detects the Dockerfile (multi-stage,
   Next.js standalone output, port 3000).
2. Set the environment variables from `.env.example` in the Coolify
   service settings, including `DATABASE_URL` pointing at your Postgres
   and `AUTH_URL` set to the public domain.
3. Deploy. Run migrations once (`npm run db:migrate`) against the DB.

## Notes kept deliberately minimal

- No middleware, no Stripe webhook handler yet — add `api/webhooks/stripe`
  when real subscription lifecycle logic lands.
- Auth callback hooks are commented stubs in `src/lib/auth.ts`.
- Checkout route creates a bare Checkout Session; trial behavior and
  customer reuse to be decided during billing refactor.
