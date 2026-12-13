import "server-only";
export const BOT_RE = /bot|crawl|spider|headless|lighthouse|slurp|preview|facebookexternalhit|whatsapp\/|pingdom|uptime/i;
export function parseUA(ua: string) {
  const device = /ipad|tablet|kindle|playbook|silk|(android(?!.*mobile))/i.test(ua) ? "tablet" : /mobi|iphone|ipod|android|blackberry|opera mini|iemobile/i.test(ua) ? "mobile" : "desktop";
  const browser = /edg\//i.test(ua) ? "Edge" : /opr\/|opera/i.test(ua) ? "Opera" : /samsungbrowser/i.test(ua) ? "Samsung Internet" : /ucbrowser/i.test(ua) ? "UC Browser" : /firefox|fxios/i.test(ua) ? "Firefox" : /chrome|crios/i.test(ua) ? "Chrome" : /safari/i.test(ua) ? "Safari" : "Other";
  const os = /windows/i.test(ua) ? "Windows" : /iphone|ipad|ipod/i.test(ua) ? "iOS" : /android/i.test(ua) ? "Android" : /mac os/i.test(ua) ? "macOS" : /cros/i.test(ua) ? "ChromeOS" : /linux/i.test(ua) ? "Linux" : "Other";
  return { device, browser, os };
}
export function geo(h: Headers) {
  const d = (v: string | null) => { if (!v) return null; try { return decodeURIComponent(v); } catch { return v; } };
  return { country: d(h.get("x-vercel-ip-country")), region: d(h.get("x-vercel-ip-country-region")), city: d(h.get("x-vercel-ip-city")) };
}
