# Cloth Hub RW — Storefront & Admin

Luxury streetwear & archive fashion storefront for Kigali, Rwanda. Built with Next.js 16 (App Router), React 19, Tailwind CSS v4, and shadcn/ui.

## Pages

- `/` — Home (hero, new arrivals, categories, about preview)
- `/shop` — Product catalog with search and category filters
- `/wishlist` — Saved items
- `/about` — Store story, location, hours, payment methods
- `/contact` — Contact form and store details
- `/login`, `/register` — Customer auth screens
- `/admin-login` — Admin sign-in
- `/admin` — Admin overview
- `/admin/products` — Product management
- `/admin/customers` — Customers
- `/admin/analytics` — Sales analytics
- `/admin/locations` — Store locations

## Getting started

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

```bash
pnpm build   # production build
pnpm start   # serve production build
```

## Notes

- Product data lives in `lib/mockData.ts`; product imagery lives in `public/products/`.
- No environment variables or external services are required to run the app.
