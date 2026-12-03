# AI Mockups Hub

A bilingual English/Arabic React + Vite project directory for an AI team. Supabase stores project records, access profiles, workspace branding, and uploaded project images. Arabic mode switches the page to RTL.

## Local setup

1. In Supabase, run [`supabase/schema.sql`](supabase/schema.sql) in **SQL Editor**. It creates the project, profile, and club settings tables, role-based RLS policies, and the `project-images` bucket.
2. Copy `.env.example` to `.env.local`, then fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` using the public project settings from your Supabase account. Keep `.env.local` out of Git. Never use a `service_role` key in this Vite app.
3. Run `npm install`, then `npm run dev`.

The app provides read-only browsing to visitors. Sign-in uses Supabase email/password accounts; create accounts through Supabase Auth. The database trigger gives each new account the `viewer` role.

### First administrator

After running the schema and creating the first account in Supabase Auth, promote that account in the SQL Editor by replacing the example email with the account's email:

```sql
update public.profiles
set role = 'admin'
where email = 'your-admin-email@example.com';
```

Sign in as that administrator to change member roles to `viewer`, `editor`, or `admin`, and to update the club name and logo URL. Editors can create and edit projects and upload images. Only admins can delete projects or manage workspace settings and roles. RLS enforces these permissions in the database as well as the interface.

If Auth users already existed before the schema was run, the schema backfills their profiles as viewers. Public visitors can continue to read projects, but writes require an authenticated Editor or Admin.

## Projects and images

Project records retain the `projects` fields used by the app. The `updated` date is set to `YYYY-MM-DD`. New PNG, JPG, and WebP images up to 10 MB upload to the public `project-images` bucket; the public URL and original filename are stored in `image` and `imageName`. Existing static paths such as `/screenshots/example.jpg` remain supported.

## Vercel

Import the GitHub repository into Vercel with build command `npm run build` and output directory `dist`. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under Vercel **Settings → Environment Variables**, then redeploy. `vercel.json` rewrites SPA paths to the Vite entry point.

## Main files

```text
src/lib/supabase.js              Supabase client, CRUD, settings, roles, and image upload
src/contexts/                    Auth and language providers
src/hooks/                       Auth and language hooks
src/i18n.js                      English and Arabic UI strings
src/components/AdminPanel.jsx    Club branding and member role management
src/components/AuthModal.jsx     Email/password sign-in
src/calm-theme.css               Calm slate and blue visual theme with RTL rules
supabase/schema.sql              Tables, role policies, trigger, and Storage setup
public/diagrams/                 Lightweight architecture diagrams
public/club-logo.svg              Default replaceable club mark
vercel.json                      SPA fallback for Vercel
```
