import { createClient } from '@supabase/supabase-js';

// NOTE: In a real production app, use process.env.REACT_APP_SUPABASE_URL
// For this demo, we provide a fallback URL that is syntactically valid to prevent
// initialization errors, but it will not connect to a real database without valid credentials.
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || 'https://bgbbypfvstwfiukhpxso.supabase.co';
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJnYmJ5cGZ2c3R3Zml1a2hweHNvIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2NjE1Nzg3NSwiZXhwIjoyMDgxNzMzODc1fQ.POjSDRv7tKAnQmkObh6lQ8nt5fksiq1C27ih8K7Tylg';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
