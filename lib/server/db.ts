import "server-only";
import { SCHEMA } from "@/db/schema.mjs";

/**
 * Database adapter.
 * - DATABASE_URL set → Neon Postgres over HTTP (@neondatabase/serverless).
 * - Local dev (or USE_LOCAL_DB=1) without DATABASE_URL → embedded PGlite in ./.data (gitignored).
 * - Production without DATABASE_URL → disabled: tracking silently no-ops, /admin shows setup.
 */
type Row = Record<string, unknown>;
type Runner = (sql: string, params?: unknown[]) => Promise<Row[]>;

export type DbKind = "neon" | "local" | "none";
export function dbKind(): DbKind {
  if (process.env.DATABASE_URL) return "neon";
  if (process.env.NODE_ENV !== "production" || process.env.USE_LOCAL_DB === "1") return "local";
  return "none";
}
export const dbEnabled = () => dbKind() !== "none";

const g = globalThis as unknown as { __ffDb?: Promise<Runner> };

async function makeRunner(): Promise<Runner> {
  if (dbKind() === "neon") {
    const { neon } = await import("@neondatabase/serverless");
    const sql = neon(process.env.DATABASE_URL!);
    // Create tables on first connection (every statement is idempotent), so a freshly
    // provisioned Neon database works without running `npm run db:migrate` by hand.
    for (const stmt of SCHEMA.split(";").map((s) => s.replace(/^\s*--.*$/gm, "").trim()).filter(Boolean)) {
      await sql.query(stmt);
    }
    return async (text, params = []) => (await sql.query(text, params)) as Row[];
  }
  const { PGlite } = await import("@electric-sql/pglite");
  const dir = process.env.LOCAL_DB_DIR || ".data/pglite";
  (await import("node:fs")).mkdirSync(dir, { recursive: true });
  const db = new PGlite(dir);
  await db.exec(SCHEMA);
  return async (text, params = []) => (await db.query<Row>(text, params)).rows;
}

/** Run a parameterised query. Returns [] when no database is configured. */
export async function query<T = Row>(sql: string, params: unknown[] = []): Promise<T[]> {
  if (!dbEnabled()) return [];
  g.__ffDb ??= makeRunner().catch((e) => { g.__ffDb = undefined; throw e; });
  const run = await g.__ffDb;
  return (await run(sql, params)) as T[];
}

/** Fire-and-forget write that never throws (tracking must never break the shop). */
export async function safeQuery(sql: string, params: unknown[] = []) {
  try { await query(sql, params); } catch (e) { console.error("[db]", (e as Error).message); }
}
