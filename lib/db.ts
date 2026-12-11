import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { createHash, timingSafeEqual } from "node:crypto";

let cached: ReturnType<typeof drizzle> | undefined;
export function db() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
  // prepare:false works with pooled hosts (Neon, Supabase)
  return (cached ??= drizzle(postgres(process.env.DATABASE_URL, { prepare: false, max: 3 })));
}

export const hash = (s: string) => createHash("sha256").update(s).digest("hex");

export function authorised(req: Request) {
  const key = process.env.API_KEY;
  if (!key) return false;
  const sent = req.headers.get("authorization") ?? "";
  return timingSafeEqual(Buffer.from(hash(sent)), Buffer.from(hash(`Bearer ${key}`)));
}
