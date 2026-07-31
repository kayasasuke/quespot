import { createClient } from '@supabase/supabase-js';

export function getSupabaseStorageClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!url || !secretKey) throw new Error('SUPABASE_STORAGE_CONFIGURATION_REQUIRED');
  return createClient(url, secretKey, { auth: { autoRefreshToken: false, persistSession: false } });
}

export function getSupabaseStorageBucket() {
  return process.env.SUPABASE_STORAGE_BUCKET ?? 'quest-media';
}
