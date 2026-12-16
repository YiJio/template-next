// setup only. functions that read and write data live in services/supabase
// packages
import { createClient } from '@supabase/supabase-js';

let client;

export const getSupabase = () => (client ??= createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!));
