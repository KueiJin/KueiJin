import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://dcmsdizygntajnwyaqzf.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable__muhcNY1hM_Ol3aymhW8nw_Vp4zpMUb';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
  },
});

export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  created_at: string;
  last_sign_in_at: string | null;
};
