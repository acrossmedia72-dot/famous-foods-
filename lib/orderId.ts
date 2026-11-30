/** FF-YYYYMMDD-XXXX — date (IST) + 4 random characters. No database needed. */
export function newOrderId(d = new Date()) {
  const ist = new Date(d.getTime() + 5.5 * 3600 * 1000);
  const ymd = ist.toISOString().slice(0, 10).replace(/-/g, "");
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const arr = new Uint32Array(4);
  globalThis.crypto.getRandomValues(arr);
  return `FF-${ymd}-${Array.from(arr, (n) => chars[n % chars.length]).join("")}`;
}
