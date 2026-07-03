# Botanica Flowers

Georgian flower shop e-commerce built with Next.js 14, TypeScript, Tailwind CSS, and Supabase.

## Features

- **Ready-made bouquets catalog** — filter by price and occasion
- **Custom bouquet builder** — pick flowers, add-ons, live preview
- **Cart & checkout** — Tbilisi-only delivery, Georgian phone validation
- **Online payment** — pluggable provider abstraction (mock/TBC/BOG/Flitt)
- **Admin panel** — manage flowers, bouquets, orders, settings

## Quick Start

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Without Supabase configured, the app runs with mock catalog data. Checkout requires Supabase.

## Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/migrations/001_initial_schema.sql` in the SQL editor
3. Run `supabase/seed.sql` for sample data
4. Create an admin user in Authentication → Users
5. Copy project URL and keys to `.env.local`

## Environment Variables

See `.env.local.example` for all options.

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key (server only) |
| `NEXT_PUBLIC_APP_URL` | App URL for payment redirects |
| `PAYMENT_PROVIDER` | `mock`, `tbc`, `bog`, or `flitt` |

## Payment Providers

Payment logic lives in `src/lib/payments/`. Set `PAYMENT_PROVIDER` to switch:

- **mock** (default) — full test flow at `/payment/mock`
- **tbc** — TBC E-Commerce (stub, add credentials)
- **bog** — BOG iPay (stub, add credentials)
- **flitt** — Flitt (stub, add credentials)

Webhook endpoint: `POST /api/payments/webhook`

## Admin

Visit `/admin/login` with your Supabase admin credentials.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Supabase (database, auth, storage)
- Noto Sans Georgian font
