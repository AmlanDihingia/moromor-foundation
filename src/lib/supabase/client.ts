import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseEnv } from "./config";
import type { Database } from "./types";

export function createClient() {
  const env = getSupabaseEnv();

  if (!env) {
    throw new Error(
      "Supabase environment variables are not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local."
    );
  }

  return createBrowserClient<Database>(env.url, env.anonKey);
}
