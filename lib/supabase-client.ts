import { createClient } from '@supabase/supabase-js';
import { env } from './env';

export function createSupabaseBrowserClient() {
  return createClient(env.supabaseUrl, env.supabaseAnonKey);
}

export function createSupabaseServerClient() {
  return createClient(env.supabaseUrl, env.supabaseServiceRole || env.supabaseAnonKey, {
    auth: { persistSession: false },
  });
}
