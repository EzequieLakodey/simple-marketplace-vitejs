# Simple Marketplace

[![CI](https://github.com/EzequieLakodey/simple-marketplace-vitejs/actions/workflows/ci.yml/badge.svg)](https://github.com/EzequieLakodey/simple-marketplace-vitejs/actions/workflows/ci.yml)

A modern e-commerce demo built as a portfolio project with **React 18**, **Vite**, **Material UI**, **Firebase** and **Stripe**.

> **Live demo:** https://simple-marketplace-tyyp.vercel.app/
>
> **Demo account:** `demo@simple-marketplace.dev` / `Demo1234!`
>
> The demo account also has the **admin role**, so you can explore `/admin`.
>
> Stripe runs in **test mode**: use card `4242 4242 4242 4242`, any future date and any CVC.

---

## Screenshots

| Home (light)                                   | Home (dark)                                  |
| ---------------------------------------------- | -------------------------------------------- |
| ![Home light](docs/screenshots/home-light.png) | ![Home dark](docs/screenshots/home-dark.png) |

| Catalog & filters                              | Admin panel                                            |
| ---------------------------------------------- | ------------------------------------------------------ |
| ![Catalog](docs/screenshots/home-products.png) | ![Admin products](docs/screenshots/admin-products.png) |

| Contact                                  | Orders                                             |
| ---------------------------------------- | -------------------------------------------------- |
| ![Contact](docs/screenshots/contact.png) | ![Admin orders](docs/screenshots/admin-orders.png) |

---

## About

Simple Marketplace is a full e-commerce experience: a Firestore catalog, search and filters, authentication (email/password and Google), a persistent cart, a **Mercado Pago Checkout Pro** flow (ARS) with orders stored in Firestore, an admin panel, and a contact inbox with rate limiting. Stripe endpoints remain available for USD/legacy use.

The project is intentionally focused on the frontend plus a small serverless layer for payments and contact. It is not a production business; it is a showcase of architecture, UX and code quality.

## Features

**Storefront**

- **Catalog** with self-hosted WebP images and graceful fallbacks.
- **ARS pricing** with **21% VAT (exclusive)**, editable per product or in batch by category.
- **Search** across title, description and category (`?q=`), accent-insensitive.
- **Filters sidebar** with categories grouped by family, counts, multi-select (`?categories=`) and a mobile drawer.
- **Pagination** with URL state (`?page=`), skeletons and empty states.
- **Stock badges**: “Only X left” (<10), “Out of stock” and disabled purchase actions.
- **Wishlist** persisted in `localStorage`, with heart actions on cards and product details.
- **Cart** persisted in `localStorage` with quantity limits and totals.
- **Product reviews** with average rating and one review per authenticated user.
- **Dark / light mode** with persistence and system preference detection.
- **Bilingual UI** (English / Spanish) with automatic detection and persistence.
- **Responsive layout**, sticky social pins and a company footer with a map link.
- **Contact form** with validation, honeypot and IP rate limiting (Upstash).

**Accounts & checkout**

- **Authentication** with Firebase Auth: email/password and **Google**.
- **Protected routes** for account, orders and checkout.
- **Order history** at `/orders` with item details and status.
- **Mercado Pago Checkout Pro** (ARS, test mode) with server-side price validation and tax line. Stripe endpoints remain for USD/legacy.
- **Orders** stored in Firestore after the payment is verified.

**Admin panel** (`/admin`, admin role required)

- Overview with products, hidden products, low stock, orders, revenue and new messages.
- Product management: create, edit, stock, visibility toggle and **tax rate** per product.
- **Taxes tab**: apply a tax rate to a whole category in one batch.
- Orders: status filter, details with subtotal/tax/total and “mark completed”.
- **CSV export** of orders.
- Contact inbox: view, mark read and archive.

## Tech stack

| Layer         | Technology                                    |
| ------------- | --------------------------------------------- |
| UI            | React 18, Material UI v5, Emotion             |
| Build         | Vite 4                                        |
| Routing       | React Router v6                               |
| Data fetching | TanStack React Query v4                       |
| Forms         | Formik + Yup                                  |
| Backend       | Firebase (Firestore + Authentication)         |
| Payments      | Mercado Pago Checkout Pro (ARS) + Stripe (optional/legacy) |
| Rate limiting | Upstash Redis + Ratelimit                     |
| i18n          | i18next + react-i18next                       |
| Tooling       | ESLint, Sass, Firebase Admin SDK (scripts)    |

## Architecture

```
.
├── api/                      # Vercel serverless functions
│   ├── create-mp-preference.js
│   ├── verify-mp-payment.js
│   ├── mp-webhook.js
│   ├── create-checkout-session.js
│   ├── verify-session.js
│   ├── stripe-webhook.js
│   ├── contact.js
│   └── health.js
├── lib/                      # Shared server-side helpers
│   ├── firebaseAdmin.js
│   ├── checkout.js
│   ├── mercadopago.js
│   └── finalizeOrder.js
├── docs/screenshots/         # README screenshots
├── public/
│   ├── products/             # Self-hosted product images (WebP)
│   └── favicon.svg
├── scripts/                  # Admin scripts (run locally)
│   ├── products.json         # Seed catalog
│   ├── seed-products.mjs
│   ├── download-images.mjs
│   ├── create-demo-user.mjs
│   ├── set-admin.mjs
│   └── deploy-rules.mjs
├── src/
│   ├── components/           # UI, catalog, admin routes, social pins...
│   ├── config/               # Category families and social links
│   ├── context/              # Auth, Cart and ColorMode providers
│   ├── i18n/                 # Locales and i18next setup
│   ├── pages/                # Home, product, cart, checkout, admin...
│   ├── theme/                # MUI light/dark themes and tokens
│   └── utils/                # Firebase config, hooks and formatters
├── firestore.rules
├── firebase.json
├── vercel.json
└── main.jsx
```

### Data model (Firestore)

- `products/{id}` — `title`, `price`, `taxRate`, `description`, `category`, `image`, `stock`, `rating`, `visible`.
- `users/{uid}` — `displayName`, `email`, `createdAt` (never passwords).
- `orders/{id}` — `userId`, `items[]`, `subtotal`, `tax`, `total`, `currency`, `customer`, `stripeSessionId`, `status`, `createdAt`.
- `pendingOrders/{orderId}` — temporary order created at checkout until payment is finalized.
- `messages/{id}` — `name`, `email`, `subject`, `message`, `status`, `createdAt`.
- `reviews/{id}` — `productId`, `userId`, `displayName`, `rating` (1–5), `comment`, `createdAt`.

Security rules (`firestore.rules`):

- `products`: public read only for visible products; only admins can write.
- `users`: only the owner can read/update; no password fields.
- `orders`: server-only creation; users can read their own orders and admins can read all/update status.
- `pendingOrders`: no client access (Admin SDK only).
- `messages`: no client access; admins can read/update. The contact form writes via the Admin SDK.
- `reviews`: public read; authenticated users can create one review per product (validated 1–5 stars and comment length); owner/admin can update or delete.

## Getting started

### 1. Requirements

- Node.js 18+
- A Firebase project with **Firestore**, **Email/Password** and **Google** auth enabled
- A Stripe account (test mode) for checkout
- (Recommended) An Upstash Redis database for contact rate limiting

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
STRIPE_WEBHOOK_SECRET=

# Mercado Pago (primary, ARS)
MP_ACCESS_TOKEN=
MP_SANDBOX=true
PUBLIC_SITE_URL=

# Contact form
FIREBASE_SERVICE_ACCOUNT=
# Vercel/Upstash integration names (also accept UPSTASH_REDIS_REST_*)
KV_REST_API_URL=
KV_REST_API_TOKEN=
```

> `VITE_*` variables are inlined at build time. The Stripe secret, the Firebase service account and the Upstash credentials are only read by the serverless functions.

### 4. Seed the catalog and rules

The seed scripts use a Firebase **service account** (Project settings → Service accounts). Keep the JSON file **outside the repository**, for example at `~/.config/simple-marketplace/service-account.json`, and export its path:

```bash
export GOOGLE_APPLICATION_CREDENTIALS="$HOME/.config/simple-marketplace/service-account.json"

npm run images:download   # download product images into public/products
npm run seed              # reset + seed the products collection
npm run seed:demo         # optional: create the demo account
npm run admin:grant -- demo@simple-marketplace.dev   # optional: grant admin role
npm run deploy:rules      # deploy firestore.rules through the Rules API
```

Add your domains under **Firebase Authentication → Settings → Authorized domains** (`localhost`, your Vercel domain, etc.).

### 5. Run locally

```bash
npm run dev
```

The Vite dev server does not run the `api/` functions. To test Stripe and the contact form locally use the Vercel CLI:

```bash
npx vercel dev
```

## Scripts

| Script                         | Description                                    |
| ------------------------------ | ---------------------------------------------- |
| `npm run dev`                  | Start Vite dev server                          |
| `npm run build`                | Production build                               |
| `npm run preview`              | Preview the production build                   |
| `npm run lint` | Run ESLint |
| `npm test` | Run the Vitest test suite |
| `npm run test:watch` | Run tests in watch mode |
| `npm run seed` | Reset and seed `products` in Firestore |
| `npm run catalog:ars` | Migrate existing products to ARS prices and the default tax rate |
| `npm run images:download`      | Download catalog images into `public/products` |
| `npm run seed:demo`            | Create/update the demo user                    |
| `npm run admin:grant -- email` | Grant the `admin` custom claim to a user       |
| `npm run deploy:rules` | Deploy Firestore security rules |

> **CI:** the GitHub Actions workflow is versioned at `docs/ci-workflow.yml`. Move it to `.github/workflows/ci.yml` (requires the `workflow` token scope) to enable lint, tests and build on every push/PR.

## Admin panel

The admin panel lives at `/admin` and requires a Firebase custom claim `admin: true`. Grant it with:

```bash
npm run admin:grant -- your@email.com
```

The user must sign in again (or refresh the token) to pick up the claim.

In this demo, the public demo account is also an admin so the panel can be explored. Changes affect the public catalog.

## Deployment

The app is deployed on **Vercel**:

1. Import the repository in Vercel.
2. Install command: `npm install`. Build command: `npm run build`.
3. Add the environment variables in **Production** and **Preview**:
    - all `VITE_FIREBASE_*`
    - `STRIPE_SECRET_KEY` (optional/legacy)
    - `STRIPE_WEBHOOK_SECRET` (optional/legacy)
    - `MP_ACCESS_TOKEN` and `MP_SANDBOX=true` for Mercado Pago test mode
    - `PUBLIC_SITE_URL` (e.g. `https://simple-marketplace-tyyp.vercel.app`)
    - `FIREBASE_SERVICE_ACCOUNT` (the **full JSON** of the service account, not the client email) for the contact form and checkout
    - `KV_REST_API_URL` and `KV_REST_API_TOKEN` for rate limiting
4. `vercel.json` adds the SPA rewrite and keeps `/api/*` as serverless functions.
5. Add the Vercel domain to Firebase **Authorized domains**.

> Without `FIREBASE_SERVICE_ACCOUNT` the contact endpoint returns `503`. Without Upstash it falls back to an in-memory limiter, which is not reliable across serverless instances.
>
> `GET /api/health` reports which integrations are configured (booleans only, no secrets).

### Payment flow (Mercado Pago)

1. The checkout form posts the cart to `POST /api/create-mp-preference`.
2. The function validates prices, calculates **subtotal + 21% VAT + total**, creates a pending order and a Mercado Pago preference (with an `Impuestos` line item).
3. Mercado Pago redirects back to `/checkout/success?provider=mercadopago&payment_id=...&external_reference=...`.
4. `/api/verify-mp-payment` fetches the payment, finalizes the order and decrements stock (idempotent).
5. `POST /api/mp-webhook` is the backup path: it fetches the payment by ID and runs the same idempotent finalizer. Pending payments show a “Payment pending” screen.

Stripe endpoints (`create-checkout-session`, `verify-session`, `stripe-webhook`) remain for USD/legacy use. Note: on this Stripe account ARS card payments are declined by Stripe; Mercado Pago handles ARS.

### Mercado Pago setup

1. Create an application in the Mercado Pago developer panel and copy the **test Access Token**.
2. Add `MP_ACCESS_TOKEN` and `MP_SANDBOX=true` to Vercel (Production/Preview) and `.env`.
3. Use test users and Mercado Pago test cards.
4. The webhook URL is sent in the preference (`notification_url`), so no extra dashboard setup is required.
5. Set `MP_SANDBOX=false` (or remove it) when switching to production credentials.

### Stripe webhook setup (optional/legacy)

Create an event destination in **Test mode** with:

- **Payload style:** Thin (recommended) or Snapshot — both work.
- **Scope:** Your account.
- **Endpoint URL:** `https://<your-domain>/api/stripe-webhook`.
- **Events:** `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.expired`.

Copy the signing secret (`whsec_...`) into Vercel as `STRIPE_WEBHOOK_SECRET` and redeploy. `checkout.session.expired` cleans up abandoned pending orders.

## Roadmap

- [x] Search, filters and pagination.
- [x] Dark mode and bilingual UI.
- [x] Stock states and admin product management.
- [x] Google authentication and admin roles.
- [x] Contact form with rate limiting.
- [x] Order history page for authenticated users.
- [x] Automated tests (Vitest + Testing Library).
- [x] Reviews and wishlist.
- [x] Stripe webhook and transactional stock decrement.
- [x] Per-product taxes (21% VAT exclusive) and ARS pricing.
- [x] Mercado Pago Checkout Pro (ARS) with webhook and idempotent finalization.
- [ ] Product image upload (Firebase Storage requires the Blaze plan; image URLs are supported).

## License

ISC. Portfolio project by [Ezequiel](mailto:ela.webdeveloper@gmail.com).
