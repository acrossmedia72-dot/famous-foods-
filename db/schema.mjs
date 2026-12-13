// Single source of truth for the database schema. Used by scripts/migrate.mjs and by
// the local PGlite database (created automatically in dev). Safe to run repeatedly.
export const SCHEMA = `
CREATE TABLE IF NOT EXISTS events (
  id bigserial PRIMARY KEY,
  ts timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL,
  visitor_id text,
  session_id text,
  path text,
  referrer text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  device text,
  browser text,
  os text,
  country text,
  region text,
  city text,
  product_id text,
  value numeric,
  props jsonb
);
CREATE INDEX IF NOT EXISTS events_ts_idx ON events (ts);
CREATE INDEX IF NOT EXISTS events_name_ts_idx ON events (name, ts);
CREATE INDEX IF NOT EXISTS events_session_idx ON events (session_id);

CREATE TABLE IF NOT EXISTS orders (
  order_id text PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  status text NOT NULL CHECK (status IN ('pending','paid','failed','cod','demo','cancelled','shipped','delivered')),
  payment text,
  total numeric,
  subtotal numeric,
  discount numeric,
  delivery numeric,
  cod_fee numeric,
  gift_wrap_fee numeric,
  coupon text,
  customer_name text,
  phone text,
  email text,
  city text,
  state text,
  pincode text,
  items jsonb,
  visitor_id text,
  session_id text,
  utm_source text,
  razorpay_order_id text,
  razorpay_payment_id text
);
CREATE INDEX IF NOT EXISTS orders_created_idx ON orders (created_at);
CREATE INDEX IF NOT EXISTS orders_phone_idx ON orders (phone);
CREATE INDEX IF NOT EXISTS orders_rzp_idx ON orders (razorpay_order_id);
-- dashboard-only: abandoned-checkout follow-up (contacted | recovered)
ALTER TABLE orders ADD COLUMN IF NOT EXISTS recovery text;

CREATE TABLE IF NOT EXISTS leads (
  id bigserial PRIMARY KEY,
  ts timestamptz NOT NULL DEFAULT now(),
  type text NOT NULL CHECK (type IN ('wholesale','contact','newsletter','back_in_stock')),
  name text,
  phone text,
  email text,
  business text,
  city text,
  data jsonb,
  status text NOT NULL DEFAULT 'new'
);
CREATE INDEX IF NOT EXISTS leads_ts_idx ON leads (ts);
`;
