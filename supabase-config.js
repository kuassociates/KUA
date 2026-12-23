// KU Associates Supabase Configuration

window.KU_SUPABASE_URL = 'https://gkkjlggzggceyvhqsofy.supabase.co';

window.KU_SUPABASE_ANON_KEY = 'sb_publishable_6H_kg3BbeZbwmNEU89grRg_O5HWlN4U';

window.kuSupabase = (window.supabase && window.KU_SUPABASE_ANON_KEY)
  ? window.supabase.createClient(
      window.KU_SUPABASE_URL,
      window.KU_SUPABASE_ANON_KEY
    )
  : null;