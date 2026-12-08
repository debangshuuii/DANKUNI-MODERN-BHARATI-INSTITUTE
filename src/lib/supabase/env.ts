export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
export const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

/** True when the public Supabase credentials are present. */
export const isSupabaseConfigured = () => Boolean(supabaseUrl && supabaseAnonKey);

/** True when server-only privileged credentials are present (form processing, private uploads). */
export const isServiceConfigured = () => isSupabaseConfigured() && Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);
