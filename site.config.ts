/**
 * Famous Foods — single source of business settings.
 * Edit values here; every page reads from this file.
 * Secrets (Razorpay, WhatsApp, email keys) live in environment variables, never here.
 */
export const siteConfig = {
  brandName: "Famous Foods",
  logoTagline: "Wholesaler & Retailer",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://famousfoods.in",
  city: "Mira Road (Naya Nagar), Mumbai",
  since: 2020,

  // Contact
  phone: "+91 77389 03750",
  phoneRaw: "+917738903750",
  whatsapp: "917738903750", // country code, no + or spaces
  email: "Famousfoodsin@gmail.com",
  address: {
    line1: "Shop No. 11, Saroopi Ayesha Co-operative Society",
    line2: "Naya Nagar, Mira Road",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "401107",
    full: "Shop No. 11, Saroopi Ayesha Co-operative Society, Naya Nagar, Mira Road, Mumbai 401107",
    geo: { lat: 19.2813, lng: 72.8724 }, // owner: confirm exact pin
  },
  hours: "Mon–Sun · 9:00 am – 10:00 pm", // PLACEHOLDER — owner to confirm
  hoursSchema: ["Mo-Su 09:00-22:00"],

  // Legal
  fssai: "[FSSAI_NO]", // PLACEHOLDER — required before launch
  gstin: "27AYXPS2960A2ZZ",

  // Social
  instagram: "https://www.instagram.com/famousfoods.in/",
  facebook: "https://www.facebook.com/", // PLACEHOLDER
  youtube: "https://www.youtube.com/", // PLACEHOLDER

  // Commerce
  currency: "INR",
  freeShippingThreshold: 799,
  deliveryFee: 60, // flat fee below the threshold — PLACEHOLDER (₹XX)
  codEnabled: process.env.NEXT_PUBLIC_COD_ENABLED === "true",
  codFee: 40,
  giftWrapFee: 49,
  bulkUpsellGrams: 5000, // show the wholesale nudge above 5kg of a single product

  // Delivery estimate rule (pincode prefix based). Edit freely.
  delivery: {
    sameCity: { prefixes: ["400", "401", "421"], minDays: 1, maxDays: 2, label: "Mumbai & Thane" },
    metro: { prefixes: ["11", "56", "60", "70", "50", "41", "38", "39"], minDays: 3, maxDays: 5, label: "Metro cities" },
    rest: { minDays: 5, maxDays: 7, label: "Rest of India" },
  },

  // Stats band (owner fills real numbers)
  stats: [
    { value: 6, suffix: "+", label: "years of swaad" },
    { value: 150, suffix: "+", label: "restaurants & caterers", placeholder: true },
    { value: 10000, suffix: "+", label: "happy home kitchens", placeholder: true },
    { value: 12, suffix: "", label: "cities served", placeholder: true },
  ],
  aggregateRating: { value: 4.8, count: 1200, placeholder: true },
  reviews: {
    /** false = hide every star/review count that comes from sample data (products.json ratings, the hero badge,
     *  rating bars, AggregateRating JSON-LD). Products with REAL reviews in data/reviews.json still show stars. */
    showRatings: false,
  },

  // Feature flags
  festiveMode: process.env.NEXT_PUBLIC_FESTIVE_MODE === "true",
  festive: {
    name: "Diwali",
    headline: "Light up the kitchen this Diwali.",
    sub: "Festive Hamper is back — desi ghee, chai patti, raw mango pickle and paneer butter masala in a gift box.",
    coupon: "FESTIVE12",
  },
  socialProofToast: false, // only turn on when wired to REAL recent orders — never fake
  welcomeCoupon: "WELCOME10",

  // Analytics (leave empty to disable)
  analytics: {
    ga4: process.env.NEXT_PUBLIC_GA4_ID || "",
    metaPixel: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
    clarity: process.env.NEXT_PUBLIC_CLARITY_ID || "",
  },

  // Forms (public keys — safe in the browser)
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "",
  recaptchaSiteKey: process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "",
  catalogueUrl: "/catalogue/famous-foods-wholesale-catalogue.pdf", // PLACEHOLDER PDF
} as const;

export type SiteConfig = typeof siteConfig;
