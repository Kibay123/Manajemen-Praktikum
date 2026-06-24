import { createClient } from '@supabase/supabase-js';

// Memastikan variabel lingkungan ada
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Variabel Supabase belum diatur di .env.local!");
}

// Export instance client agar bisa digunakan di mana saja
export const supabase = createClient(supabaseUrl, supabaseKey);