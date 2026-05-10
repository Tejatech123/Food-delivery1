import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder';

export const isMockMode = supabaseUrl.includes('your-project-id') || supabaseAnonKey === 'your-anon-key' || supabaseAnonKey === 'placeholder';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

