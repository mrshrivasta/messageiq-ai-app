import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://utnuzpmjuidrdemsnhsq.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV0bnV6cG1qdWlkcmRlbXNuaHNxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY5ODA1MzcsImV4cCI6MjA4MjU1NjUzN30.XNX_FAOeuvgfO36sFWXGROv0XAdL-BxKSOsiAqfku3g';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
