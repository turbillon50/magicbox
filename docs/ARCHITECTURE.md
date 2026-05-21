# Architecture

```
app/                   Next.js routes (App Router)
  (marketing)/         Public landing + legal + support
  (auth)/              Sign in / sign up
  (dashboard)/         Private PWA shell + dashboard routes
  (admin)/             Admin shell + admin routes
  splash/              Animated splash route
components/            Reusable UI (shadcn primitives + app-shell + admin)
config/                Source of truth for declarative behaviour
industry-templates/    Industry templates (restaurant, real-estate, …)
integrations/          Thin wrappers over third-party SDKs
lib/                   Auth helper, DB client, schemas, utilities
modules/               Feature modules (registered in config/modules.config.ts)
public/                Static assets + manifest + service worker
services/              Server-only business logic
ui-archetypes/         Visual operating modes
```

## Layering

- **Pages render.** They compose data + UI but do not own logic.
- **Services handle logic.** They read from `lib/db/client` and never call
  Clerk / Resend / Twilio directly — those go through `integrations/`.
- **Modules own features.** Routes, components, schemas — all under
  `modules/<id>/`.
- **Configs control behaviour.** Module on/off, roles, archetypes, industry
  template all live in `config/`.

## Demo mode

When env vars are missing the app keeps working:

- `lib/auth.ts` returns a demo super-admin so every route renders.
- `lib/db/client` throws only if a service calls it without configuration.
- Each `integrations/*` wrapper reports `isConfigured()` based on env vars.
- The admin dashboard surfaces "missing env" badges from
  `config/integrations.config.ts`.
