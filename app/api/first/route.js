import { hasCerebras } from "../craft/providers.mjs";
import { neon } from "@neondatabase/serverless";
import { claim, publicSite } from "./claim.mjs";

export const dynamic = "force-dynamic";
export async function GET(request) {
  if (
    process.env.DATABASE_URL &&
    new URL(request.url).searchParams.has("claimed")
  ) {
    try {
      const db = neon(process.env.DATABASE_URL);
      const rows = await db.query("SELECT element FROM mc_world_firsts");
      return Response.json(
        { claimed: rows.map((row) => row.element) },
        { headers: { "Cache-Control": "no-store" } },
      );
    } catch {
      return Response.json({ error: "Unavailable" }, { status: 503 });
    }
  }
  return Response.json(
    {
      site: publicSite(process.env.SITE_URL),
      enabled: !!process.env.DATABASE_URL,
      cerebras: hasCerebras(process.env),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
export async function POST(request) {
  if (!process.env.DATABASE_URL)
    return Response.json({ disabled: true }, { status: 503 });
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return new Response(null, { status: 415 });
  let payload;
  try {
    const raw = await request.text();
    if (raw.length > 50000) return new Response(null, { status: 413 });
    payload = JSON.parse(raw);
  } catch {
    return new Response(null, { status: 400 });
  }
  try {
    const db = neon(process.env.DATABASE_URL);
    const result = await claim(payload ?? {}, (text, values) =>
      db.query(text, values),
    );
    return result
      ? Response.json(result)
      : Response.json({ error: "Invalid unlock path" }, { status: 400 });
  } catch {
    return Response.json(
      { error: "Could not confirm the world first." },
      { status: 503 },
    );
  }
}
