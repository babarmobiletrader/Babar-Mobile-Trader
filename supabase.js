const SUPABASE_URL = "https://tdouuylposokoicuuitk.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_w18-HFI7_T6erXzlWBLAAg_yZPWOAv-";

const bmtAuthOptions = window.location.pathname.endsWith("/login.html")
  ? { auth: { experimental: { passkey: true } } }
  : {};

window.bmtSupabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  bmtAuthOptions
);

console.log("BMT Supabase initialized");
