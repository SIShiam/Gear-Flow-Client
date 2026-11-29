# GearFlow - Equipment Rental Platform (Client Frontend)

## Project Name & Objective
**GearFlow** is an enterprise equipment rental marketplace where equipment owners can list heavy machinery, photography equipment, vehicles, agriculture tools, and event equipment for rent. Customers can browse, search, filter, book, and securely pay for equipment using Stripe.

- **Client Live Site**: https://gearflow-app.vercel.app (or local `http://localhost:3000`)
- **Backend API URL**: https://gearflow-server.onrender.com (or local `http://localhost:5000`)

---

## ⚡ Examiner Demo Credentials
One-click login buttons are integrated directly on the Login page for instant testing:
- **Admin**: `admin@gearflow.com` / `Admin123!`
- **Owner**: `owner@gearflow.com` / `Owner123!`
- **Customer**: `customer@gearflow.com` / `Customer123!`

---

## Key Features & Compliance
1. **Recruiter-Level Visual Design**:
   - Modern industrial amber & dark slate color palette.
   - Refined typography, balanced whitespace, and crisp card layouts.
   - Rebranded modern **X** icon in the footer (replacing the old Twitter bird).
   - Light Mode and Dark Mode theme toggle with Local Storage persistence.
2. **Dynamic Routes & Reload Stability**:
   - ⚠️ **Zero errors on page reload from any route**.
   - ⚠️ **Logged-in users are NEVER redirected to Login upon reloading private routes** (powered by authenticated session hydration and persistent JWT).
3. **Authentication & Role-Based Access Control (RBAC)**:
   - Email and Password registration with real-time requirement indicators (uppercase, lowercase, min 6 characters).
   - Google Social Login (automatically assigns `Customer` role by default).
   - Strict role protection across Customer, Owner, and Admin dashboards.
4. **Challenge 1: Server-Side Search, Filter, Sort & Pagination**:
   - Dynamic search by equipment name, location, and brand.
   - Category filtering (Construction, Photography, Vehicles, Agriculture, Electronics, Event Equipment).
   - Price range slider and stock availability filter.
   - Sorting by Price (Low to High / High to Low) and Recently Added.
5. **Equipment Booking & Stripe Escrow Checkout**:
   - Interactive booking modal with automatic duration and total cost calculation.
   - Stripe card validation and payment intent processing.
   - Live confetti explosion on confirmation with instant receipt generation.
6. **Challenge 3: Dynamic Admin & Owner Analytics**:
   - Recharts-powered interactive graphs.
   - Owner Analytics: Fleet size, completed rentals, total earnings, monthly revenue chart, and rental status distribution.
   - Admin Analytics: Global users, equipment inventory, pending approvals, total revenue, and monthly booking volume.
7. **Customer Dashboard**:
   - `My Rentals`: Full booking status, transaction history, and rental duration.
   - `Saved Favorites`: Database-synced wishlist with 1-click removal.
   - `Profile`: Update name, photo, phone, and delivery address.

---

## NPM Packages Used
- `next` (`^14.2.23`): Next.js App Router framework.
- `react` & `react-dom` (`^18.3.1`): Core UI library.
- `typescript` (`^5.6.3`): Static typing and robust developer experience.
- `tailwindcss` (`^3.4.14`): Utility-first CSS styling.
- `framer-motion` (`^11.11.11`): Smooth fluid animations on banner, featured items, and category cards.
- `lucide-react` (`^0.454.0`): Modern vector icon library.
- `recharts` (`^2.13.3`): Interactive data visualization charts for Admin and Owner analytics.
- `@stripe/stripe-js` & `@stripe/react-stripe-js` (`^4.9.0`): Official Stripe payment integration.
- `canvas-confetti` (`^1.9.3`): Visual celebratory celebration effect on successful payment.
- `sweetalert2` (`^11.6.13`): Professional modal alerts and toast notifications.
- `clsx` & `tailwind-merge` (`^2.5.4`): Dynamic conditional class names.

---

## Environment Variables (.env.local)
Create `.env.local` inside the client folder:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_51MockStripePublishableKeyForEquipmentRental2026LiveKey
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

---

## Getting Started
```bash
# 1. Enter client directory
cd client

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.local.example .env.local

# 4. Start development server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.
