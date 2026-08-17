import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

if (!supabaseUrl || !supabaseAnonKey) {
  // Reason: Fail gracefully during development/tests when env vars are missing
  // eslint-disable-next-line no-console
  console.warn(
    "Supabase environment variables are not set. Please configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY."
  );
}

// Create the real client only if env vars are present to avoid import-time errors in tests
const internalClient: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

// Lightweight wrapper that defers to the real client at call time
const supabase = {
  from: (...args: Parameters<SupabaseClient["from"]>) => {
    if (!internalClient) {
      throw new Error("Supabase environment variables are not configured");
    }
    // @ts-expect-error - TS cannot narrow dynamic method access cleanly here
    return internalClient.from(...args);
  },
} as unknown as SupabaseClient;

export default supabase;


