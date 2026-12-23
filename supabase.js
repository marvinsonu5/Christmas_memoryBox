const SUPABASE_URL = "https://ntdoegatkwmixoxjofrf.supabase.co";

const SUPABASE_KEY = "sb_publishable_gLkLnmyNB-nyQNYKNAVzSQ_Fu1xq4T6";

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);