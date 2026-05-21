# Deploy to Vercel

The app deploys with **no configuration**. Demo mode renders every route
without any env vars — useful for client showcases.

## Steps

1. Push to GitHub.
2. Import the repo into Vercel as a Next.js project.
3. (Optional) Add env vars from `.env.example` — Clerk and Neon to enable
   real auth and data, then payments / email / SMS / maps as needed.
4. Deploy.

## Recommended production setup

- **Auth**: Clerk
- **DB**: Neon Postgres + Drizzle
- **Email**: Resend
- **SMS / WhatsApp**: Twilio
- **Payments**: Stripe + Mercado Pago
- **AI**: OpenRouter
- **Maps**: Google Maps
