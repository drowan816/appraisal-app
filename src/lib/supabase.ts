import { createClient } from "@supabase/supabase-js";

const PROJECT_URL = "https://mcsqwmjrevclakmgimfg.supabase.co";

function supabaseProjectUrl(value: string | undefined) {
  const raw = value?.trim() ?? "";
  try {
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    if (url.hostname === "mcsqwmjrevclakmgimfg.supabase.co") {
      return url.origin;
    }
  } catch {
    // A missing or malformed env value falls back to the project origin.
  }
  return PROJECT_URL;
}

const supabaseUrl = supabaseProjectUrl(process.env.NEXT_PUBLIC_SUPABASE_URL);
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
