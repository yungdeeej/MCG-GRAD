# MCG Career College — Graduation Registration 2026

A production-ready graduation registration web page for MCG Career College, featuring integrated Stripe payment processing, real-time order summaries, and an admin dashboard.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS v4 with MCG brand design system
- **Payments:** Stripe Checkout (server-side session creation → redirect to Stripe hosted page)
- **Database:** SQLite via better-sqlite3 (repository pattern — easily swappable to Supabase/PostgreSQL)
- **Form Validation:** Zod + React Hook Form
- **Icons:** Lucide React
- **Fonts:** Outfit (headings) + DM Sans (body) via next/font/google
- **Deployment Target:** Vercel or Replit

## Setup Instructions

### 1. Clone and Install

```bash
git clone <repo-url>
cd MCG-GRAD
npm install
```

### 2. Environment Variables

```bash
cp .env.example .env.local
```

Fill in the values in `.env.local`:

| Variable | Description |
|---|---|
| `STRIPE_SECRET_KEY` | Stripe secret key (sk_test_...) |
| `STRIPE_PUBLISHABLE_KEY` | Stripe publishable key (pk_test_...) |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook secret (whsec_...) |
| `NEXT_PUBLIC_BASE_URL` | Your app URL (http://localhost:3000 for dev) |
| `DATABASE_PATH` | Path to SQLite database file (default: ./data/registrations.db) |
| `ADMIN_PASSWORD` | Password for the admin dashboard |

### 3. Database Setup

The SQLite database is created automatically on first request. The `data/` directory must exist:

```bash
mkdir -p data
```

### 4. Logo

Download the MCG logo and save it to the public images directory:

```bash
curl -o public/images/mcg-logo.png "https://mcgcollege.com/wp-content/uploads/2024/08/Logo.png"
```

### 5. Run Locally

```bash
npm run dev
```

Visit http://localhost:3000 — it redirects to `/graduation`.

## Stripe Test Mode

### Getting Test Keys

1. Go to [dashboard.stripe.com](https://dashboard.stripe.com)
2. Toggle to **Test mode**
3. Go to **Developers → API keys**
4. Copy the **Publishable key** (pk_test_...) and **Secret key** (sk_test_...)

### Local Webhook Testing

Install the [Stripe CLI](https://stripe.com/docs/stripe-cli):

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Copy the webhook signing secret (whsec_...) and add it to your `.env.local`.

### Test Card Numbers

- **Success:** 4242 4242 4242 4242
- **Declined:** 4000 0000 0000 0002
- **3D Secure:** 4000 0025 0000 3155

Use any future expiry date and any 3-digit CVC.

## Deploying to Vercel

1. Push to GitHub
2. Connect repo to [Vercel](https://vercel.com)
3. Add all environment variables in the Vercel dashboard
4. Deploy

**Important:** Update `NEXT_PUBLIC_BASE_URL` to your production domain.

### Production Stripe Setup

1. Switch Stripe keys from test to live
2. Create a webhook endpoint at: `https://yourdomain.com/api/webhooks/stripe`
3. Select event: `checkout.session.completed`
4. Test with a real $30 payment

## Deploying to Replit

### 1. Import the Project

- Go to [replit.com](https://replit.com) and click **Create Repl**
- Choose **Import from GitHub** and paste the repository URL
- Replit will detect the `.replit` and `replit.nix` config files automatically

### 2. Set Secrets (Environment Variables)

In Replit, go to the **Secrets** tab (lock icon in the sidebar) and add:

| Key | Value |
|---|---|
| `STRIPE_SECRET_KEY` | `sk_test_...` |
| `STRIPE_PUBLISHABLE_KEY` | `pk_test_...` |
| `STRIPE_WEBHOOK_SECRET` | `whsec_...` |
| `NEXT_PUBLIC_BASE_URL` | Your Replit URL (e.g. `https://your-project.repl.co`) |
| `ADMIN_PASSWORD` | Your chosen admin password |

**Important:** `NEXT_PUBLIC_BASE_URL` **must** be set to your Replit deployment URL for Stripe payment redirects to work correctly.

### 3. Run

Click the **Run** button. Replit will install dependencies and start the dev server on port 3000. Replit automatically provides a public URL.

### 4. Deploy (Publish)

Click **Deploy** in the top right to publish your Repl. This runs `npm run build && npm start` for a production build.

### 5. Configure Stripe Webhook

In the Stripe Dashboard, create a webhook endpoint pointing to:
```
https://your-project.repl.co/api/webhooks/stripe
```
Select event: `checkout.session.completed`

### Database Persistence Note

The SQLite database lives on Replit's filesystem. During active development it persists, but it may reset if the Repl is inactive for a long period. For a production deployment with guaranteed persistence, consider migrating to Supabase or another hosted PostgreSQL — the code uses a repository pattern that makes swapping straightforward.

## Admin Dashboard

Access at `/admin`. Enter the password set in `ADMIN_PASSWORD` env var.

Features:
- KPI cards: Total Registrations, Paid, Revenue, Graduates, Guests
- Filterable registration table (All / Paid / Pending)
- CSV export

## Project Structure

```
/app
  /graduation           — Main registration page
  /graduation/confirmation — Post-payment success page
  /admin                — Admin dashboard
  /api/checkout         — Stripe checkout session creation + retrieval
  /api/webhooks/stripe  — Stripe webhook handler
  /api/admin/registrations — Admin API (list, export CSV)
/components
  /ui                   — Reusable UI components (Button, Input, Card, Badge, Stepper)
  /graduation           — Page-specific components
/lib
  stripe.ts             — Stripe client initialization
  db.ts                 — SQLite database + repository pattern
  validations.ts        — Zod schemas + constants
  calendar.ts           — ICS calendar file generation
/styles
  globals.css           — Tailwind base + MCG custom properties
/public/images          — Logo and static assets
```
