import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://ibiphhuzkijiagdjnscu.supabase.co";
const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImliaXBoaHV6a2lqaWFnZGpuc2N1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg0NjUzNDksImV4cCI6MjExNDA0MTM0OX0.2qFE15eKJMXmOUaEtP7xrqEJh95npnT0pNyN0Pl-AkQ";

export function getSupabaseServerPublicClient() {
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
