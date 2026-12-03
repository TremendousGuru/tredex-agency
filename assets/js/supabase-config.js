/* Public browser configuration only. Never place a Supabase secret/service_role key here. */
window.TREDEX_SUPABASE_CONFIG = {
  url: "https://qfscxverqamkilvcufvx.supabase.co",
  publishableKey: "sb_publishable_hNyZdWobtFevXxUfKWZufg_2fsrwSjg"
};
window.TREDEX_ADMIN_CONFIGURED = !window.TREDEX_SUPABASE_CONFIG.url.startsWith("YOUR_") && !window.TREDEX_SUPABASE_CONFIG.publishableKey.startsWith("YOUR_");
