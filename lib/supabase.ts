import { createClient } from '@supabase/supabase-js';

// NOTE: In a real production app, use process.env.REACT_APP_SUPABASE_URL
// For this demo, we provide a fallback URL that is syntactically valid to prevent
// initialization errors, but it will not connect to a real database without valid credentials.
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || 'https://placeholder-project.supabase.co';
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);