// Supabase project used for sign-in and for saving progress across devices.
// The publishable (anon) key is meant to be public: row-level security on the
// "progress" table makes sure each person can only read and write their own row.
// Never put a secret or service_role key in this file.
// Leave url empty to run the app without sign-in (progress stays on this device only).
window.SUPABASE_CONFIG = {
  url: "https://gfhyshjdynblsgktytvv.supabase.co",
  anonKey: "sb_publishable_54aqtqeD_tRN5XqyTi4pAQ_1KUBEfiO"
};
