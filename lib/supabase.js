import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Check if variables exist AND are not placeholders
export const isSupabaseConfigured = 
  !!supabaseUrl && 
  !!supabaseKey && 
  !supabaseUrl.includes('your-project-url') &&
  !supabaseUrl.includes('placeholder');

if (!isSupabaseConfigured) {
  // Suppress warning if it's just local development without env
  // console.warn('Supabase URL or Key is missing. Using placeholder values. Auth calls will fail unless mocked.');
}

// Ensure we have at least a valid string to prevent immediate crash
const url = isSupabaseConfigured ? supabaseUrl : 'https://placeholder.supabase.co';
const key = isSupabaseConfigured ? supabaseKey : 'placeholder-key';

export const supabase = createClient(url, key);
