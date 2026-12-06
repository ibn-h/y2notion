import { createClient } from "@supabase/supabase-js";
import { SUPABASE_ENABLED } from "@/lib/constants";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;

export const supabase =
  SUPABASE_ENABLED && url && key ? createClient(url, key) : null;
