# Simple Marketplace

A modern e-commerce demo built as a portfolio project with **React 18**, **Vite**, **Material UI**, **Firebase** and **Stripe**.

> **Live demo:** https://simple-marketplace-tyyp.vercel.app/
>
> **Demo account:** `demo@simple-marketplace.dev` / `Demo1234!`
>
> Stripe runs in **test mode**: use card `4242 4242 4242 4242`, any future date and any CVC.

---

## About

Simple Marketplace is a full front-end e-commerce flow: a real product catalog stored in Firestore, authentication, a persistent cart, bilingual UI (ES/EN) and a Stripe Checkout payment flow with orders persisted in Firestore.

The project is intentionally focused on the client side plus a small serverless layer for payments. It is not a production business; it is a showcase of architecture, UX and code quality.

## Features

- **Catalog** with 24 products, local WebP images and graceful image fallbacks.
- **Search** by title, description and category (`?q=`), accent-insensitive.
- **Category filters** derived from the catalog.
- **Pagination** with URL state (`?page=`), skeletons and empty states.
- **Cart** persisted in `localStorage` with quantity controls and totals.
- **Authentication** with Firebase Auth (email/password) and protected routes.
- **Checkout** with shipping details and **Stripe Checkout** (test mode).
- **Orders** stored in Firestore after the payment is verified.
- **Bilingual UI** (English / Spanish) with automatic detection and persistence.
- **Responsive** layout with a custom MUI theme.
- **Quality**: ESLint, lazy-loaded routes, code splitting and accessible labels.

## Tech stack

| Layer | Technology |
|---|---|
| UI | React 18, Material UI v5, Emotion |
| Build | Vite 4 |
| Routing | React Router v6 |
| Data fetching | TanStack React Query v4 |
| Forms | Formik + Yup |
| Backend | Firebase (Firestore + Authentication) |
| Payments | Stripe Checkout (serverless functions on Vercel) |
| i18n | i18next + react-i18next |
| Tooling | ESLint, Sass, Firebase Admin SDK (scripts) |

## Architecture

```
.
├── api/                      # Vercel serverless functions
│   ├── create-checkout-session.js
│   └── verify-session.js
├── public/
│   ├── products/             # Self-hosted product images (WebP)
│   └── favicon.svg
├── scripts/                  # Admin scripts (run locally)
│   ├── products.json         # Seed catalog
│   ├── seed-products.mjs
│   ├── download-images.mjs
│   ├── create-demo-user.mjs
│   └── deploy-rules.mjs
├── src/
│   ├── components/
│   ├── context/              # Auth + Cart providers
│   ├── i18n/                 # Locales and i18next setup
│   ├── pages/
│   ├── theme/                # MUI theme and design tokens
│   └── utils/firebase/       # Firebase client config
├── firestore.rules
├── firebase.json
├── vercel.json
└── main.jsx
```

### Data model (Firestore)

- `products/{id}` — `title`, `price`, `description`, `category`, `image`, `stock`, `rating`.
- `users/{uid}` — `displayName`, `email`, `createdAt` (never passwords).
- `orders/{id}` — `userId`, `items[]`, `total`, `customer`, `stripeSessionId`, `status`, `createdAt`.

Security rules (`firestore.rules`):

- `products`: public read, no client writes (seeding uses the Admin SDK).
- `users`: only the owner can read/update; no password fields.
- `orders`: authenticated users can create/read their own orders.

## Getting started

### 1. Requirements

- Node.js 18+
- A Firebase project with **Firestore** and **Email/Password** auth enabled
- A Stripe account (test mode) for the checkout flow

### 2. Install

```bash
npm install
```

### 3. Environment variables

Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=

# Server-side only (never prefix with VITE_)
STRIPE_SECRET_KEY=
PUBLIC_SITE_URL=
```

> `VITE_*` variables are inlined at build time. The Stripe secret is only read by the serverless functions.

### 4. Seed the catalog and rules

The seed scripts use a Firebase **service account** (Project settings → Service accounts). Keep the JSON file **outside the repository**, for example at `~/.config/simple-marketplace/service-account.json`, and export its path:

```bash
export GOOGLE_APPLICATION_CREDENTIALS="$HOME/.config/simple-marketplace/service-account.json"

npm run images:download   # download product images into public/products
npm run seed              # reset + seed the products collection
npm run seed:demo         # optional: create the demo account
npm run deploy:rules      # deploy firestore.rules through the Rules API
```

Add your domains under **Firebase Authentication → Settings → Authorized domains** (`localhost` and your Vercel domain).

### 5. Run locally

```bash
npm run dev
```

The Vite dev server does not run the `api/` functions. To test the Stripe flow locally use the Vercel CLI:

```bash
npx vercel dev
```

## Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run seed` | Reset and seed `products` in Firestore |
| `npm run images:download` | Download catalog images into `public/products` |
| `npm run seed:demo` | Create/update the demo user |
| `npm run deploy:rules` | Deploy Firestore security rules |

## Deployment

The app is deployed on **Vercel**:

1. Import the repository in Vercel.
2. Install command: `npm install`. Build command: `npm run build`.
3. Add the environment variables in **Production** and **Preview**:
   - all `VITE_FIREBASE_*`
   - `STRIPE_SECRET_KEY`
   - optional `PUBLIC_SITE_URL` (e.g. `https://simple-marketplace-tyyp.vercel.app`)
4. `vercel.json` adds the SPA rewrite and keeps `/api/*` as serverless functions.
5. Add the Vercel domain to Firebase **Authorized domains**.

### Payment flow

1. The checkout form posts the cart to `POST /api/create-checkout-session`.
2. The function validates prices against Firestore and creates a Stripe Checkout Session.
3. Stripe redirects back to `/checkout/success?session_id=...`.
4. `/api/verify-session` confirms the payment; the authenticated client stores the order in Firestore and clears the cart.

No Stripe webhook is required for this demo.

## Roadmap

- [ ] Order history page for authenticated users.
- [ ] Admin panel for product management.
- [ ] Automated tests (Vitest + React Testing Library).
- [ ] Stripe webhook for server-side order creation.
- [ ] Image zoom / gallery on the product detail page.

## License

ISC. Portfolio project by [Ezequiel](mailto:ela.webdeveloper@gmail.com).
