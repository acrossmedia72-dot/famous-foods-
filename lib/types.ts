export type Variant = { size: string; price: number; mrp: number; sku: string; inStock: boolean; lowStock?: boolean };
export type ComboItem = { id: string; size: string };
export type Combo = { discount: number; fixed: ComboItem[]; pick?: { count: number; categories: string[]; size: string } };
export type Product = {
  id: string; slug: string; name: string; category: string; isVeg: boolean; tagline: string; description: string;
  ingredients: string; howToUse: string[]; shelfLife: string; storage: string; serves: string; nutrition: string;
  variants: Variant[]; images: string[]; badges: string[]; rating: number; reviewCount: number; pairsWith: string[];
  popularity: number; addedAt?: string; combo?: Combo; gift?: boolean; festiveOnly?: boolean; isNew?: boolean;
};
export type Category = { id: string; name: string; short: string; blurb: string; image: string; isVeg?: boolean; h1: string };
export type Coupon = { code: string; type: "percent" | "flat"; value: number; minOrder: number; maxDiscount?: number; expiry: string; festiveOnly?: boolean; description: string };
export type CartItem = { key: string; id: string; size: string; qty: number; picks?: string[] };
export type Recipe = {
  slug: string; title: string; isVeg: boolean; time: number; difficulty: string; serves: number; image: string; intro: string;
  products: ComboItem[]; ingredients: string[]; steps: string[];
};
export type Client = { name: string; city: string; area: string; type: string; image: string; productsSupplied: string[]; since: number; placeholder?: boolean };
export type Customer = { name: string; phone: string; email?: string; pincode: string; city: string; state: string; house: string; street: string; landmark?: string; note?: string; giftWrap?: boolean; giftMessage?: string };
export type OrderLine = { id: string; name: string; size: string; qty: number; unit: number; total: number; picks?: string[] };
export type OrderSummary = {
  orderId: string; lines: OrderLine[]; subtotal: number; discount: number; delivery: number; codFee: number; giftWrapFee: number;
  total: number; coupon?: string; customer: Customer; payment: "razorpay" | "cod" | "demo"; paymentId?: string; eta: string; createdAt: string;
};
