# Famous Foods — D2C website

Mobile-first D2C store and wholesale lead site for **Famous Foods** (Wholesaler & Retailer), Mira Road, Mumbai.
Built with Next.js 16 (App Router) + TypeScript + Tailwind CSS 4, Framer Motion, Zustand (cart/wishlist in localStorage), Fuse.js search, Razorpay and the WhatsApp Cloud API.

**There is no admin dashboard and no database.** Products, places, coupons, recipes and site settings live in plain files in `/data` and `site.config.ts`.

```bash
npm install
cp .env.example .env.local   # fill in keys (optional for a first look)
npm run dev                  # http://localhost:3000
```

Without Razorpay keys the site runs in **DEMO MODE**: checkout simulates an order, charges nothing and sends nothing. A yellow banner says so.

---

## 1. Editing content

| What | File |
|---|---|
| Phone, WhatsApp, email, address, FSSAI, GSTIN, hours, free-delivery threshold, delivery fee, COD fee, delivery-time rule, stats numbers, festive mode | `site.config.ts` |
| Products, prices, pack sizes, stock | `data/products.json` |
| Category names and images | `data/categories.json` |
| Coupons | `data/coupons.json` |
| Famous places supplied ("Where our products go") | `data/clients.json` (+ map cities in `data/cities.json`) |
| Recipes | `data/recipes.json` |
| Customer reviews / business testimonials | `data/reviews.json`, `data/business-testimonials.json` |
| FAQs | `data/faqs.json` |
| UI text (for the Hindi toggle later) | `data/i18n/en.json`, `data/i18n/hi.json` |
| Photos & videos (media slots) | `data/media.ts` → files in `public/media/` (full list: `MEDIA-SLOTS.md`) |

### Add or change a product
Open `data/products.json` and copy an existing product block. The fields:

- `id` / `slug`: a unique URL name, e.g. `"kashmiri-chilli-powder"`. The page becomes `/product/kashmiri-chilli-powder`.
- `category`: one of the ids in `data/categories.json`.
- `isVeg`: shows the green dot when `true` and the red dot when `false`.
- `variants`: `[{ "size": "500g", "price": 120, "mrp": 140, "sku": "FF-…", "inStock": true, "lowStock": false }]`.
  - Set `inStock: false` to show "Notify me on WhatsApp".
  - Set `lowStock: true` to show "Only a few left".
- Product photos are **media slots**, not this field: add files to `public/media/` and fill `PRODUCT-<SLUG>-1` … `-4` in `data/media.ts` (`-1` is the pack shot used on cards).
- `badges`: `"Bestseller"`, `"New"`, `"Save 15%"` and so on.
- `pairsWith`: product ids used for "Goes well with" and "Perfect pair".

Combos have a `combo` block. Their price is **calculated from the products inside, minus the discount**, so you never type a combo price yourself.

### Add a "famous place" (wholesale showcase)
Add a block to `data/clients.json`:
```json
{ "name": "Hotel Example", "city": "Mumbai", "area": "Bandra", "type": "Hotel", "image": "/images/clients/hotel-example.jpg", "productsSupplied": ["Birista"], "since": 2022 }
```
If the city isn't on the map yet, add it to `data/cities.json` with its latitude and longitude. **Only list places that have agreed to be named.**

### Festive mode
Set `NEXT_PUBLIC_FESTIVE_MODE=true` and redeploy. This:
- swaps the hero banner and headline (text is in `site.config.ts → festive`),
- shows the Festive Hamper,
- turns on the `FESTIVE12` coupon.

---

## 2. Payments → WhatsApp: how it works

1. The customer clicks **Pay** and the browser calls `POST /api/create-order` with only the product id, size, quantity and coupon.
2. The server **recalculates the total from `data/products.json` and `data/coupons.json`**. Any price sent by the browser is ignored. It then creates a Razorpay Order. The order details are stored in that order's `notes`, which act as our tiny database.
3. Razorpay Checkout opens with the order id (themed `#048ECF`, prefilled name/phone/email).
4. On success, the browser posts `razorpay_order_id`, `razorpay_payment_id` and `razorpay_signature` to `POST /api/verify-payment`. The server:
   - verifies the **HMAC-SHA256 signature** with the key secret,
   - re-fetches the order and payment from Razorpay and checks the status and amount,
   - only then sends the order to WhatsApp (`lib/server/notify/whatsapp.ts`) and a backup email (`lib/server/notify/email.ts`).
5. The **webhook** `POST /api/razorpay-webhook` (event `payment.captured`) runs the same confirmation. That way the order still reaches WhatsApp if the customer closes the tab right after paying.
6. **No duplicate messages:** after the WhatsApp message goes out, the flag `ff_notified=1` is written back to the Razorpay order's notes, and both paths check it. The webhook also waits 8 seconds so the browser path normally finishes first.
7. Order IDs look like `FF-YYYYMMDD-XXXX`.

A fake success callback fails the signature check. A tampered price is never read. Neither one triggers a WhatsApp message.

### Razorpay test mode (step by step)
1. Create a Razorpay account. Go to **Dashboard → switch to Test Mode → Account & Settings → API Keys → Generate key**.
2. Put `RAZORPAY_KEY_ID=rzp_test_…` and `RAZORPAY_KEY_SECRET=…` in `.env.local` (and in Vercel). A **TEST MODE** banner appears.
3. Under **Payment Capture**, make sure **automatic capture** is ON.
4. Go to **Webhooks → Add**:
   - URL: `https://YOUR-DOMAIN/api/razorpay-webhook`
   - Event: `payment.captured`
   - Choose a secret and set it as `RAZORPAY_WEBHOOK_SECRET`.
5. Pay with Razorpay's test UPI (`success@razorpay`) or a test card from their docs.

**Going live:** finish KYC (GSTIN + bank). The Shipping, Refund, Privacy and Terms pages must already be live; they are included. Then generate **Live** keys, replace both keys (`rzp_live_…`), create the webhook again in Live mode, and redeploy. The banner disappears automatically.

### WhatsApp Cloud API (Meta) setup
1. Go to [business.facebook.com](https://business.facebook.com), then **WhatsApp Manager**, and add a phone number for the API. It must be a number that is **not** active in the normal WhatsApp app. The owner's number `917738903750` *receives* the alerts.
2. In **Meta for Developers → your app → WhatsApp → API Setup**, copy the **Phone number ID** into `WHATSAPP_PHONE_NUMBER_ID`.
3. Create a **System User** permanent token with the `whatsapp_business_messaging` permission and put it in `WHATSAPP_TOKEN`.
4. Create a message template named `new_order_alert` (category **Utility**, language **English**) with this body. Meta doesn't allow line breaks inside variables, so the line breaks live in the template:
   ```
   🛍️ NEW ORDER – Famous Foods
   Order ID: {{1}}
   Payment: {{2}}
   Items: {{3}}
   {{4}}
   Customer: {{5}}
   Address: {{6}}
   Note: {{7}}
   ```
5. Once the template is approved, place a test order.

If you'd rather use **Interakt, AiSensy or WATI**:
- set `WHATSAPP_PROVIDER` to `interakt`, `aisensy` or `wati`,
- put that provider's API key in `WHATSAPP_TOKEN`,
- create the same 7-variable template there.

All the sending code is in one file, `lib/server/notify/whatsapp.ts`.

### Environment variables
See `.env.example`. Never put secrets in front-end code. The only keys that reach the browser are the `NEXT_PUBLIC_*` ones, and they are all public by design.

| Variable | Purpose |
|---|---|
| `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` | Create orders and verify payment signatures |
| `RAZORPAY_WEBHOOK_SECRET` | Verify webhook calls |
| `WHATSAPP_TOKEN` / `WHATSAPP_PHONE_NUMBER_ID` | Send the owner's order alert |
| `OWNER_WHATSAPP_NUMBER` | Who receives alerts (default `917738903750`) |
| `ORDER_EMAIL` / `EMAIL_API_KEY` | Backup order email via Resend |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Wholesale, contact and newsletter forms → email. Create the key at web3forms.com with Famousfoodsin@gmail.com |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | Optional reCAPTCHA v3 on the wholesale form |
| `NEXT_PUBLIC_COD_ENABLED` | Cash on Delivery toggle (orders go to WhatsApp marked "COD – confirm by call") |
| `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_META_PIXEL_ID`, `NEXT_PUBLIC_CLARITY_ID` | Analytics. These load only after cookie consent |

---

## 3. Deploy on Vercel
1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project → import the repository**. The framework is detected automatically.
3. Add the environment variables from `.env.example`.
4. Deploy, then add your domain under **Settings → Domains**. Set `NEXT_PUBLIC_SITE_URL` to it and redeploy.
5. Update the Razorpay webhook URL to the live domain.

The free tier is enough to start.

---

## 4. Placeholders to replace before launch ✅

- [ ] **FSSAI number**: `site.config.ts → fssai` (currently `[FSSAI_NO]`). This is required on food sites.
- [ ] **Real prices, MRPs and pack sizes**: every `variants` entry in `data/products.json`. All current prices are samples.
- [ ] **Product names, ingredients, nutrition and shelf life**: `data/products.json` (marked "owner to confirm").
- [ ] **Ratings and review counts** on each product: `rating`, `reviewCount` in `data/products.json`.
- [ ] **Sample reviews**: `data/reviews.json` (`"sample": true`), and business testimonials in `data/business-testimonials.json`.
- [ ] **Aggregate rating "4.8 from 1,200 reviews"**: `site.config.ts → aggregateRating`.
- [ ] **Stats band** ([X]+ restaurants, kitchens, cities): `site.config.ts → stats`.
- [ ] **Client cards** (all are `"placeholder": true`): `data/clients.json`. Only add names of places that agreed.
- [ ] **Delivery fee** (₹60 below ₹799), **COD fee**, **gift-wrap fee**: `site.config.ts`.
- [ ] **Shop hours** and **map coordinates**: `site.config.ts`.
- [ ] **Facebook / YouTube links**: `site.config.ts`.
- [ ] **"No added preservatives\*" claim**: confirm per product (home trust strip, About page).
- [ ] **Veg / non-veg FSSAI dot** for the Non-Veg masala range: confirm the correct marking.
- [ ] **Bulk sizes, MOQs and credit terms**: `app/wholesale/page.tsx`.
- [ ] **About page**: timeline years, founder and next-generation names, photos and quotes (`app/about/page.tsx`).
- [ ] **Wholesale catalogue PDF**: replace `public/catalogue/famous-foods-wholesale-catalogue.pdf`.
- [ ] **Photos & videos**: every photo/video is an empty **media slot** (170 of them). Put files in `public/media/` and set their paths in `data/media.ts` — `MEDIA-SLOTS.md` lists each slot id, page, ratio and what to shoot. Layouts never jump because every slot keeps its aspect ratio.
- [ ] **Logo**: `components/ui/brand.tsx` (`DiamondMark`) and `public/images/logo-mark.svg` are recreations of the two-diamond "F" mark. Swap in the original logo file.
- [ ] **Policy pages**: drafts in `app/shipping-policy`, `app/refund-policy`, `app/privacy-policy`, `app/terms`. Review them (ideally with a lawyer or CA).
- [ ] **Social proof toast**: off (`site.config.ts → socialProofToast`). Only turn it on once it is wired to real orders.

---

## 7. Dashboard setup (`/admin`)

The site records its own analytics (page views, product views, cart, checkout, searches, WhatsApp clicks) and every order in a Postgres database, and shows them in a private owner dashboard at **/admin**. No names, phone numbers, emails or addresses are ever sent with analytics events; customer details are stored only on the order row, server-side.

**One-time setup (≈10 minutes)**

1. **Create the database.** In Vercel → your project → **Storage** → *Create* → **Neon (Postgres)**, or sign up at neon.tech and create a project. Copy the connection string (`postgres://…`).
2. **Add environment variables** in Vercel → Project → Settings → Environment Variables (Production):
   - `DATABASE_URL` = the connection string
   - `ADMIN_PASSWORD` = a long password only you know
   - `ADMIN_SECRET` = a random 32+ character string (`openssl rand -hex 32`)
3. **Create the tables** once from your computer: `DATABASE_URL="postgres://…" npm run db:migrate` (safe to run again after updates).
4. **Redeploy.** Open `https://your-site/admin`, sign in, and visits start appearing within a minute.

**What you get:** Overview (revenue, orders, AOV, conversion, visitors, sessions, add-to-cart rate, abandoned checkouts, returning visitors — each compared with the previous period), revenue/orders/visitor charts, the funnel, top products/sources/cities, plus pages for Orders (search, filter, status, WhatsApp, CSV), Abandoned checkouts (one-tap WhatsApp recovery with a coupon), Products, Customers (repeat buyers first, CSV), Traffic, Search (incl. zero-result searches), Marketing (coupons, popup, WhatsApp clicks) and Leads (CSV), and a Live view refreshing every 15s.

**Good to know**
- *Include test orders* (top bar) adds demo-mode and Razorpay test-key orders; leave it off for real numbers.
- Tag campaign links with UTM parameters (`?utm_source=instagram&utm_campaign=diwali`) to see them under Traffic → Sources/Campaigns.
- City/state come from Vercel's location headers, so they show only on the deployed site.
- Without `DATABASE_URL` in production the shop works exactly as before; tracking does nothing and `/admin` shows a "Connect your database" screen.
- Security: login is rate-limited (5 tries / 15 min), the session cookie is HMAC-signed, httpOnly, secure, `sameSite=strict` and lasts 7 days; `/admin` is `noindex` and blocked in robots.txt, and admin visits are never tracked.

**Local development with sample data**

```bash
npm run db:migrate      # creates the local embedded database in ./.data (no DATABASE_URL needed)
npm run db:seed         # fills it with 90 days of demo visits/orders/leads (stop `npm run dev` first)
```

Put `ADMIN_PASSWORD` and `ADMIN_SECRET` in `.env.local`, run `npm run dev`, and open http://localhost:3000/admin. The seed script **refuses to run** when `DATABASE_URL` is set or in production — never point it at the live database. `npm run db:seed -- --reset` wipes the local tables first.

## 6. Design system — warm Indian masala brand

- **Colours** (all in `app/globals.css`): cream page `#FBF7F0`, beige sections `#F3EBDD`, white cards with a `#E8DFD0` border and a very soft shadow, text `#2B2420` / muted `#6B5E52`.
  - **Primary = logo red `#AF2620`** (headings, primary buttons, prices). White text on it passes WCAG AA (6.7:1).
  - **Secondary = logo blue `#048ECF`** (badges, small icons, hover accents). Links and small text use a deeper version, `#03699A`, so they pass AA on cream.
  - To swap primary and secondary, change `--primary` and `--second` at the top of `globals.css`.
  - Two exceptions: the FSSAI veg/non-veg marks keep their regulatory green/brown, and the WhatsApp button keeps WhatsApp green so people recognise it.
- **Fonts**: Fraunces (headings, 500–600), DM Sans (body/UI, 16px+), Tiro Devanagari Hindi (one decorative word per section at most). All are self-hosted via `next/font`.
- **Components**: pill buttons (`btn btn-primary`, `btn btn-outline`, `btn btn-ghost`), cards (`card card-hover`: lifts slightly, image zooms 3%), 12–16px corners, 1200px max width, section spacing 80px desktop / 48px mobile.
- **No** dark theme, gradients, glass, glows, numbered labels, marquees, counters or scroll animations.
- **Photos**: a slot with no file in `data/media.ts` shows a clean empty placeholder (beige box, image icon, slot label) at the final aspect ratio. Real photos are served as WebP/AVIF and lazy-loaded by `next/image`.
- **Real-only content**: reviews and business testimonials marked `"sample": true`, and clients marked `"placeholder": true`, are hidden automatically. Their sections appear once you add real entries.

---

## 5. Project map
```
app/                 pages (App Router) + /api serverless functions
  api/create-order   server-priced Razorpay order
  api/verify-payment signature check → WhatsApp + email
  api/razorpay-webhook  payment.captured fallback (idempotent)
  api/cod-order      Cash on Delivery (flagged)
components/          UI (layout, product, home, forms, checkout, wholesale)
lib/                 catalog, pricing (shared browser/server), store, analytics, delivery rule
lib/server/          Razorpay, order notes encoding, notifiers (server-only)
data/                ← edit these
scripts/             seed, media-slot list generator, order sanity test
```

Useful scripts:
- `node scripts/generate-media-slots.mjs` regenerates `MEDIA-SLOTS.md` and adds any new slot ids to `data/media.ts` (it keeps the paths you already filled). Run it after adding products, recipes or clients.
- `npx tsx scripts/test-order.ts` prints a sample owner WhatsApp message.
