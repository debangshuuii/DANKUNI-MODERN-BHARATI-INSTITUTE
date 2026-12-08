import "server-only";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { createClient as createJsClient } from "@supabase/supabase-js";
import { supabaseAnonKey, supabaseUrl, isSupabaseConfigured, isServiceConfigured } from "./env";

/** Session-aware client for authenticated admin requests. RLS applies as the signed-in user. */
export function createSessionClient() {
  if (!isSupabaseConfigured()) return null;
  const cookieStore = cookies();
  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          /* called from a Server Component — middleware refreshes the session instead */
        }
      },
    },
  });
}

/** Cookie-less anonymous client for public, cacheable reads. RLS exposes published rows only. */
export function createPublicClient() {
  if (!isSupabaseConfigured()) return null;
  return createJsClient(supabaseUrl, supabaseAnonKey, { auth: { persistSession: false } });
}

/**
 * Privileged client. SERVER ONLY — bypasses RLS. Used exclusively in route handlers for
 * validated form inserts, private document uploads and application-status lookups.
 */
export function createServiceClient() {
  if (!isServiceConfigured()) return null;
  return createJsClient(supabaseUrl, process.env.SUPABASE_SERVICE_ROLE_KEY as string, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
