#!/usr/bin/env node
// Creates/updates the tables. Usage: DATABASE_URL=postgres://… npm run db:migrate
// Without DATABASE_URL it migrates the local PGlite database in ./.data (dev only).
import { SCHEMA } from "../db/schema.mjs";

if (process.env.DATABASE_URL) {
  const { neon } = await import("@neondatabase/serverless");
  const sql = neon(process.env.DATABASE_URL);
  for (const stmt of SCHEMA.split(";").map((s) => s.trim()).filter(Boolean)) await sql.query(stmt);
  console.log("✓ Neon database migrated (events, orders, leads)");
} else {
  const { PGlite } = await import("@electric-sql/pglite");
  const { mkdirSync } = await import("node:fs");
  const dir = process.env.LOCAL_DB_DIR || ".data/pglite";
  mkdirSync(dir, { recursive: true });
  const db = new PGlite(dir);
  await db.exec(SCHEMA);
  await db.close();
  console.log("✓ Local database migrated in .data/pglite (set DATABASE_URL to migrate Neon)");
}
