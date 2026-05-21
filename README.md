# vforge-app-template — Delivery-ready master app

> Idea → Industry → Modules → Branding → Deploy.

A production-ready, forkable, Vercel-deployable master application template.
This is **not** a marketing landing page — it is the foundation used to
deliver real client apps quickly: restaurant ordering, real estate, school
communications, business networks, security inspections, ecommerce, booking,
logistics, CRM, marketplaces.

The repo is modular, configurable and forkable. Every new client project
starts from here.

## What's in the box

- **Next.js 15 (App Router)** + TypeScript strict + TailwindCSS + shadcn/ui
- **Clerk** auth (with demo-mode fallback so the app boots without keys)
- **Neon** Postgres + **Drizzle** ORM (lazy — only required when you use it)
- **Stripe** + **Mercado Pago** payment-ready layer
- **Resend** email · **Twilio** SMS / WhatsApp · **Google Maps** · **OpenRouter** AI
- **PWA** manifest + service worker + mobile bottom nav + desktop sidebar
- **Dark-first** premium UI, cinematic but usable
- **6 UI Archetypes**: fintech · cinematic · operations · productivity · marketplace · messaging
- **5 industry templates**: restaurant · real-estate · business-network · school · security-inspections
- **25 modules** with config-driven enable/disable
- **6 roles**, **30+ atomic permissions**, per-user overrides
- **API Center** with prepaid credits, metered usage, resale-ready ledger
- **Communication Center** (in-app, email, SMS, WhatsApp, push) with audience selectors
- **Knowledge / Legal / Press centers** (admin-editable)
- **Audit logs · Feature flags · Automation engine · Webhook center**

## Quickstart

```bash
pnpm install
cp .env.example .env.local      # everything is optional — boots in demo mode
pnpm dev
```

Open <http://localhost:3000>. The app renders every screen even without env vars.

## Required for production

- **Clerk** publishable + secret keys for real auth
- **Neon** `DATABASE_URL` to persist data

Everything else is optional and unlocks features as you connect it.

## Routes

### Public

`/` · `/splash` · `/about` · `/features` · `/pricing` · `/faq` · `/contact`
· `/support` · `/status` · `/press` · `/knowledge` · `/terms` · `/privacy`
· `/cookies` · `/delete-account`

### Private (PWA shell)

`/dashboard` · `/dashboard/messages` · `/dashboard/notifications`
· `/dashboard/profile` · `/dashboard/settings` · `/dashboard/api-center`
· `/dashboard/billing` · `/dashboard/help`

### Admin

`/admin` · `/admin/users` · `/admin/roles` · `/admin/permissions`
· `/admin/content` · `/admin/media` · `/admin/communications`
· `/admin/knowledge` · `/admin/legal` · `/admin/press` · `/admin/analytics`
· `/admin/payments` · `/admin/integrations` · `/admin/api-center`
· `/admin/usage` · `/admin/automations` · `/admin/settings`
· `/admin/audit-logs` · `/admin/ui-mode` · `/admin/industry`

## Industry templates

| Template               | Recommended archetype     |
| ---------------------- | ------------------------- |
| `restaurant`           | marketplace + operations  |
| `real-estate`          | cinematic                 |
| `business-network`     | marketplace + messaging   |
| `school`               | productivity + messaging  |
| `security-inspections` | operations                |

Activate one with `NEXT_PUBLIC_INDUSTRY="<id>"` or via Admin → Industry.

## Scripts

| Script             | Description                          |
| ------------------ | ------------------------------------ |
| `pnpm dev`         | Run Next.js dev server               |
| `pnpm build`       | Production build                     |
| `pnpm start`       | Run the production build             |
| `pnpm lint`        | Lint via Next/ESLint                 |
| `pnpm typecheck`   | `tsc --noEmit`                       |
| `pnpm check:env`   | Compare `.env.local` to `.env.example` |
| `pnpm db:generate` | Generate Drizzle migrations          |
| `pnpm db:push`     | Push schema to the database          |
| `pnpm db:studio`   | Open Drizzle Studio                  |

## Documentation

- `docs/ARCHITECTURE.md` — where things live and why
- `docs/MODULES.md` — how to add a new module
- `docs/DEPLOY.md` — deploying to Vercel
- `industry-templates/README.md` — industry templates registry
- `ui-archetypes/README.md` — UI archetype system

## License

MIT (or whatever you set in `package.json`).
