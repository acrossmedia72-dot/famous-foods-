import "server-only";
export function paymentMode(): "live" | "test" | "demo" {
  const k = process.env.RAZORPAY_KEY_ID || "";
  if (k.startsWith("rzp_live_") && process.env.RAZORPAY_KEY_SECRET) return "live";
  if (k.startsWith("rzp_test_") && process.env.RAZORPAY_KEY_SECRET) return "test";
  return "demo";
}
