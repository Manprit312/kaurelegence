# Kaurelegence

Modern ecommerce for Indian ethnic clothing — sarees, suits, kurtis, lehengas, and dupattas. Built with a feminine luxury aesthetic (beige, white, soft pink).

## Tech Stack

- **Next.js 15** (App Router)
- **React 19** + **TypeScript**
- **Tailwind CSS 4**
- **Supabase** (PostgreSQL)
- **Node.js API routes** (`src/app/api`)
- **Razorpay** payments
- **Zustand** (cart & wishlist)
- **Framer Motion** animations

## Features

- Homepage with hero banner & category grid
- Product listing with search, filters, and sort
- Product detail pages with size/color selection
- Cart & wishlist (persisted locally)
- User registration & login (JWT cookies)
- Admin dashboard with order overview
- Razorpay checkout & payment verification
- Order tracking with status timeline
- Mobile-responsive, Instagram-inspired UI

## Project Structure

```
src/
├── app/                    # Pages & API routes
├── components/             # UI, layout, product, cart, admin
├── lib/
│   ├── supabase/           # Client, types, mappers
│   ├── db/                 # users, products, orders queries
│   ├── auth.ts             # JWT session cookies
│   └── products.ts         # Server-side product fetching
├── store/                  # Zustand cart & wishlist
├── types/
└── data/                   # Seed product catalog
supabase/
└── schema.sql              # Run once in Supabase SQL Editor
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Supabase setup

1. Open your [Supabase project](https://supabase.com/dashboard/project/nsednoidqxsodnlkcbaf/sql/new).
2. Run the SQL in `supabase/schema.sql` (creates `users`, `products`, `orders` tables).
3. Run `supabase/cms-schema.sql` (CMS tables) and `supabase/site-visits.sql` (store traffic analytics).
4. Copy **Project URL**, **publishable key**, and **service_role key** (Settings → API).

### 3. Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable / anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | **Required** for server API routes |
| `JWT_SECRET` | Min 32 characters for auth tokens |
| `RAZORPAY_*` | Razorpay test/live keys |
| `NEXT_PUBLIC_APP_URL` | e.g. `http://localhost:3000` |

Your publishable key is already in `.env.example` format. Add the **service role** key from the dashboard — without it, seed/register/order APIs will fail due to RLS.

### 4. Seed the database

```bash
npm run seed
```

Creates sample products and admin user:

- **Email:** `admin@kaurelegence.com`
- **Password:** `Admin@12345`

Or use **Seed Products** on `/admin` after logging in as admin.

### 5. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Razorpay Setup

1. Create a [Razorpay](https://razorpay.com) account.
2. Use **Test Mode** keys in `.env.local`.
3. Complete checkout on `/checkout` while logged in.

## API Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/products` | List with filters |
| POST | `/api/products/seed` | Seed catalog |
| POST | `/api/orders` | Create order |
| POST | `/api/payments/create-order` | Razorpay order |
| POST | `/api/payments/verify` | Verify payment |

## Admin Access

Register with `admin@kaurelegence.com` or use the seeded admin account, then visit `/admin`.

## Production Build

```bash
npm run build
npm start
```

Set all env vars in Vercel (or your host), including `SUPABASE_SERVICE_ROLE_KEY`.

---

© Kaurelegence — Luxury Indian Ethnic Wear
