# Tredex Agency CMS setup

The admin interface and public CMS renderer are prepared for Supabase. The GitHub branch intentionally does not reuse the existing `tredex-outreach` or `ranger-bridge` Supabase projects.

## Dedicated project still required
Create a dedicated Supabase project named `tredex-agency-cms`. Then:
1. Run the SQL in `supabase/schema.sql` in that project's SQL Editor.
2. Add the project's Project URL and publishable key to `assets/js/supabase-config.js`. Never put a secret/service-role key in this file.
3. Create the first admin user in Supabase Auth (disable public signups after creating it).
4. Set the user's server-managed `app_metadata.role` to `admin` using the Supabase dashboard or a trusted server-side Admin API. Do not set this role from user-editable metadata or browser code.
5. Test login, media upload, draft save, publish/unpublish, and public visibility before using the CMS on the production website.

Import Kawkib projects and reviews as CSV drafts from the Portfolio and Reviews sections. Project CSV columns: `title,slug,client_name,service,summary,cover_image,project_url,featured`. Review CSV columns: `reviewer_name,reviewer_role,source,source_url,review_text,rating,project_title,verified`. Imported records remain unpublished until checked and approved.\n\nSet a GA4 Measurement ID in Admin → Site settings only after creating the GA4 property. Analytics is not activated until a visitor accepts optional analytics cookies.\n\n## Admin URLs
- `/admin/login.html`
- `/admin/index.html`

## CMS collections
Services, Fiverr-style service listings/gigs, portfolio projects, UGC samples, Kawkib-sourced reviews, blog posts, and public site settings.

## Security
Every CMS table has RLS. Published content is public-readable; only authenticated users with the server-managed `app_metadata.role = admin` can manage records. The `tredex-media` bucket is public-read and admin-write. Never expose Supabase secret/service-role keys in the frontend.

## Existing lead routes
The current Formspree endpoints and WhatsApp destination remain unchanged. CMS setup does not replace them.
