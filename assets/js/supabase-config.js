/* Public browser configuration only. Never place a Supabase secret/service_role key here. */
window.TREDEX_SUPABASE_CONFIG = {
  url: "YOUR_SUPABASE_PROJECT_URL",
  publishableKey: "YOUR_SUPABASE_PUBLISHABLE_KEY"
};
window.TREDEX_ADMIN_CONFIGURED = !window.TREDEX_SUPABASE_CONFIG.url.startsWith("YOUR_") && !window.TREDEX_SUPABASE_CONFIG.publishableKey.startsWith("YOUR_");
