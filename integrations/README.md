# Integrations

Thin wrappers around third-party SDKs. Each integration self-reports its
configuration state from `config/integrations.config.ts`. Modules call
integrations via these wrappers, never directly.

## Demo mode

Every integration checks for its env vars before calling out. When missing,
it returns a clearly labelled mock so the app keeps rendering.
