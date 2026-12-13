import "server-only";
import { cookies } from "next/headers";

export type RangeKey = "today" | "yesterday" | "7d" | "30d" | "90d" | "custom";
export type Range = { key: RangeKey; from: Date; to: Date; prevFrom: Date; prevTo: Date; label: string; days: number; test: boolean };

const IST = 330 * 60_000;
/** Start of the IST day containing `d`, as a UTC Date. */
const istDayStart = (d: Date) => { const x = new Date(d.getTime() + IST); x.setUTCHours(0, 0, 0, 0); return new Date(x.getTime() - IST); };
const DAY = 86_400_000;

/** Reads the dashboard's date range + "include test orders" from cookies (set by the client toolbar). */
export async function getRange(): Promise<Range> {
  const c = await cookies();
  const key = (c.get("ff_adm_range")?.value || "7d") as RangeKey;
  const test = c.get("ff_adm_test")?.value === "1";
  const now = new Date();
  const today = istDayStart(now);
  let from: Date, to: Date, label: string;
  switch (key) {
    case "today": from = today; to = now; label = "Today"; break;
    case "yesterday": from = new Date(today.getTime() - DAY); to = today; label = "Yesterday"; break;
    case "30d": from = new Date(today.getTime() - 29 * DAY); to = now; label = "Last 30 days"; break;
    case "90d": from = new Date(today.getTime() - 89 * DAY); to = now; label = "Last 90 days"; break;
    case "custom": {
      const f = c.get("ff_adm_from")?.value, t = c.get("ff_adm_to")?.value;
      const fd = f && /^\d{4}-\d{2}-\d{2}$/.test(f) ? new Date(`${f}T00:00:00+05:30`) : new Date(today.getTime() - 6 * DAY);
      const td = t && /^\d{4}-\d{2}-\d{2}$/.test(t) ? new Date(new Date(`${t}T00:00:00+05:30`).getTime() + DAY) : now;
      from = fd; to = td > fd ? td : new Date(fd.getTime() + DAY); label = `${f || ""} → ${t || ""}`; break;
    }
    default: from = new Date(today.getTime() - 6 * DAY); to = now; label = "Last 7 days";
  }
  const len = to.getTime() - from.getTime();
  return { key, from, to, prevFrom: new Date(from.getTime() - len), prevTo: from, label, days: Math.max(1, Math.ceil(len / DAY)), test };
}
