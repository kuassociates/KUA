KU ASSOCIATES WEBSITE — START HERE

IMPORTANT: This is a starter connection package. Do not upload until you have completed the SQL setup and inserted your publishable key.

1. Open supabase-config.js in VS Code.
2. Replace PASTE_YOUR_SUPABASE_PUBLISHABLE_KEY_HERE with your Supabase Publishable key (sb_publishable_...). Keep the quotes. Never put a secret/service_role key here.
3. Run database-setup.sql in Supabase SQL Editor as the project owner/postgres role.
4. Upload index.html, admin.html, admin.js, supabase-config.js and database-setup.sql to the root of your existing GitHub repository KUA. Keep any existing asset files if your repository has them; this index has embedded images.
5. Open https://kuassociates.github.io/KUA/admin.html and sign in using your existing Supabase Auth user email and password.

Admin access is checked through the ku_admin_users allowlist. The SQL script does not automatically add new admins. Your existing administrator user should already be in that table.

NOTE: The admin interface currently supports login, enquiry viewing/status updates, project add/edit/delete, and basic page-view totals. Project image upload and detailed daily/monthly analytics are not included in this first package.
