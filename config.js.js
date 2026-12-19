// config.js - Konfigurasi Koneksi Supabase
window.APP_CONFIG = {
  SUPABASE_URL: "https://furffelgotxvstzhadfa.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_FxxmtpqbYUaOogJqjLsK-Q_KwFa23W4",
  APP_NAME: "SahidPustaka"
};

// Inisialisasi Supabase Client
const { createClient } = supabase;
window.db = createClient(window.APP_CONFIG.SUPABASE_URL, window.APP_CONFIG.SUPABASE_ANON_KEY);
