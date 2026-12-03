# AI Mockups Hub

A React + Vite project directory for an AI team. Supabase is the source of truth for project records and uploaded project images; the app no longer uses a local JSON catalog or browser storage for project changes.

## Connect Supabase

1. Create a Supabase project.
2. In **SQL Editor**, run [`supabase/schema.sql`](supabase/schema.sql). It creates `public.projects`, enables row-level security, creates the `project-images` public storage bucket, and adds the policies needed by this frontend.
3. To import the two existing starter entries once, run [`supabase/seed.sql`](supabase/seed.sql). Skip this if you want to start with an empty collection.
4. Copy `.env.example` to `.env.local` and fill in the Project URL and **anon / publishable** key from Supabase project settings:

   ```env
   VITE_SUPABASE_URL=https://YOUR-PROJECT-ID.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_KEY
   ```

   Never put a Supabase `service_role` key in a Vite variable or commit it to GitHub.
5. Install and start the app:

   ```bash
   npm install
   npm run dev
   ```

Restart Vite after changing `.env.local`. If connection settings or database policies are missing, the app displays an error and a retry action instead of falling back to browser data.

## Project records and images

The app reads `projects` with `select('*')`; create and edit actions use `upsert`; delete removes the row by `id`. The `updated` column is set to the current local date in `YYYY-MM-DD` format.

New images selected in the project form are uploaded to the `project-images` Supabase Storage bucket. The returned public URL is saved as `image`, and the original filename is saved as `imageName`. If no replacement is uploaded, an existing `image` URL or legacy path such as `/screenshots/example.jpg` is kept. The bucket is configured for PNG, JPG, and WebP up to 10 MB.

## Access policy

The included SQL policies allow public visitors using the anon key to read, add, update, delete projects, and upload images. This suits an openly editable community catalog. Anyone can change its contents, so do not store private information. For a moderated or private workspace, add Supabase Auth and change the write and Storage policies to require authenticated users.

## Deploy on Vercel

1. Push the repository to GitHub and import it into Vercel.
2. Use the Vite defaults: build command `npm run build`, output directory `dist`, install command `npm install`.
3. In Vercel **Settings → Environment Variables**, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` for the required environments.
4. Redeploy after adding or changing environment variables.

## Layout

```text
src/lib/supabase.js          Supabase client and project/storage operations
src/data/mockupsData.js      Shared UI status labels and helpers
src/components/              Navigation, cards, filters, and project modals
supabase/schema.sql          Table, RLS, and Storage setup
supabase/seed.sql            Optional one-time import of starter records
public/diagrams/             Lightweight architecture diagrams
public/screenshots/          Legacy static screenshots
```
