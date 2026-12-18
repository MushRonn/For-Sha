# Somewhere in My Memories

A personal digital scrapbook and letter experience.

## Stack

- Next.js 16 (App Router) + React + TypeScript
- Tailwind CSS v4
- Framer Motion
- Supabase (PostgreSQL, Storage, Auth)
- Zod + Lucide React

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy environment variables:

   ```bash
   cp .env.example .env.local
   ```

   Fill in `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
   `SUPABASE_SERVICE_ROLE_KEY`, and `NEXT_PUBLIC_SITE_URL`.

3. Apply the database migration in `supabase/migrations/0001_initial.sql`
   via the Supabase SQL editor or the Supabase CLI.

4. Create an admin user in Supabase Auth, then set their profile role to
   `admin`:

   ```sql
   update public.profiles set role = 'admin' where email = 'you@example.com';
   ```

5. Create a storage bucket named `media` (public) if the migration did not.

6. Run the dev server:

   ```bash
   npm run dev
   ```

## Build

```bash
npm run build
npm start
```

## Deployment (Vercel + Supabase)

1. Push the repository to GitHub.
2. Import the project in Vercel and set the environment variables.
3. Deploy. Vercel auto-detects Next.js.
4. Configure the Supabase project URL in `NEXT_PUBLIC_SITE_URL`.

## Security

- RLS policies restrict public reads to published content.
- Only authenticated admins can write.
- Service-role key is server-only; never exposed to the browser.
- No visitor tracking, analytics, or location collection.

## Known limitations

- Supabase credentials are required for data persistence, auth, and uploads.
  Without them the site renders with empty states.
- Audio file must be provided as a URL via Settings.
