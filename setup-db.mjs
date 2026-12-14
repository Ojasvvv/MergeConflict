import { seed, values } from "./catalog.mjs";
import { neon } from "@neondatabase/serverless";
import { readFile } from "node:fs/promises";
if (!process.env.DATABASE_URL) {
  console.error("Set DATABASE_URL in .env.local and retry.");
  process.exit(1);
}
try {
  const db = neon(process.env.DATABASE_URL);
  const tables = (
    await readFile(new URL("./schema.sql", import.meta.url), "utf8")
  )
    .split(";")
    .map((s) => s.trim())
    .filter(Boolean);
  await db.transaction([
    ...tables.map((s) => db.query(s)),
    db.query(seed, values),
  ]);
  console.log("Neon tables and milestone catalog ready.");
} catch {
  console.error(
    "Database setup failed. Check the Neon URL and schema permissions.",
  );
  process.exitCode = 1;
}
