# Botanica Flowers

Georgian flower shop e-commerce built with Next.js 14, TypeScript, Tailwind CSS, and Cloudinary.

## Features

- **Ready-made bouquets catalog** — filter by price and occasion
- **Custom bouquet builder** — pick flowers, add-ons, live preview
- **Cart & checkout** — Tbilisi-only delivery, Georgian phone validation
- **Online payment** — pluggable provider abstraction (mock/TBC/BOG/Flitt)
- **Admin panel** — manage flowers, bouquets, orders, settings
- **Cloudinary** — image hosting + persistent JSON data on Vercel

## Quick Start

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Default admin password (dev): `admin` — set `ADMIN_PASSWORD` in production.

## Data Storage

- **Local dev:** JSON files in `data/` (flowers, bouquets, orders, settings)
- **Production (Vercel):** When Cloudinary is configured, data syncs to Cloudinary as raw JSON files so admin changes persist across deploys

## Cloudinary Setup

1. Create account at [cloudinary.com](https://cloudinary.com)
2. Copy Cloud Name, API Key, API Secret from Dashboard
3. Add to `.env.local` or Vercel environment variables

Images upload to `botanica/bouquets/` folder. Data JSON stored at `botanica/data/`.

## Environment Variables

| Variable | Description |
|----------|-------------|
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `ADMIN_PASSWORD` | Admin panel password |
| `NEXT_PUBLIC_APP_URL` | App URL for payment redirects |
| `PAYMENT_PROVIDER` | `mock`, `tbc`, `bog`, or `flitt` |

## Vercel Deploy

1. Import GitHub repo on Vercel
2. Add all env vars from `.env.local.example`
3. Set `ADMIN_PASSWORD` to a strong password
4. Set `NEXT_PUBLIC_APP_URL` to your Vercel domain after first deploy

## Admin

Visit `/admin/login` with your admin password.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Cloudinary (images + data persistence)
- Noto Sans Georgian font
