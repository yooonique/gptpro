# Campus Cafe MVP PWA

Next.js App Router + TypeScript + Tailwind + Supabase MVP for campus cafe pickup ordering.

## Features
- Customer: menu list/detail, cart, checkout, success page, order history
- Admin: realtime order board, order detail/status update, menu and inventory management
- PWA: manifest + service worker install, basic offline shell + push event handling
- Push notifications for admins when new orders are created (realtime remains primary)

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env.local`:
   ```env
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   SUPABASE_SERVICE_ROLE_KEY=...

   # Web Push VAPID
   NEXT_PUBLIC_VAPID_PUBLIC_KEY=...
   VAPID_PRIVATE_KEY=...
   VAPID_SUBJECT=mailto:admin@your-school.edu
   ```
3. Apply SQL schema in Supabase SQL editor: `supabase-schema.sql`.
4. Start dev server:
   ```bash
   npm run dev
   ```

## Push notifications notes
- Admin users should click **Enable Notifications** on `/admin/orders`.
- Subscription records are stored in `push_subscriptions`.
- New order creation triggers `sendNewOrderPushNotifications` in server logic.
- Notification click opens `/admin/orders`.

## Tests
Run:
```bash
npm test
```

Covers core order creation calculations and payload validation.
