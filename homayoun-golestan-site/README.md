# Homayoun Golestan — Artist Website

A mobile-first English artist website for **Homayoun Golestan**, built with Next.js App Router, TypeScript, Tailwind CSS and Supabase.

## What is included

- Home, About, Works archive and individual work pages, Timeline, Courses, Journal and Contact.
- Private admin area for managing confirmed artist content.
- Supabase Auth, Postgres database, Row Level Security and image storage.
- Contact and course-interest forms (no payment integration).
- Base SEO: metadata, Open Graph, robots.txt and sitemap.xml.
- Brand assets: HG monogram and the correctly spelled **HOMAYOUN GOLESTAN** wordmark.
- Screenshot-derived gallery images. Work names, release years, biography, timeline and course content remain blank/pending until confirmed by the artist.

## Current Supabase project

A Supabase project has already been created and connected for this starter:

- Project: `homayoun-golestan`
- Project ref: `onfwdgwynwvxkgxwnhzw`
- Region: `eu-west-2` (London)
- Dashboard: <https://supabase.com/dashboard/project/onfwdgwynwvxkgxwnhzw>

The initial schema is deployed. All **12 application tables** were checked and have RLS enabled. Public-read/admin-write policies, the `artist-media` public bucket and admin-only object-management policies are in place. The seeded profile contains only the name and the three professional roles visible in the supplied Instagram screenshot. No works, release dates, events or blog posts were invented.

## Run locally (Windows PowerShell)

Requirements: Node.js 20.9 or later, npm 10 or later.

```powershell
cd homayoun-golestan-site
Copy-Item .env.example .env.local
npm install
npm run dev
```

Open <http://localhost:3000>.

`.env.example` contains the current project's Supabase URL and publishable key. The publishable key is intended for public client use; Row Level Security remains the access-control boundary. Do not create or commit a `service_role`/secret key. `.env.local` is excluded by `.gitignore`.

For local development, `NEXT_PUBLIC_SITE_URL` is `http://localhost:3000`.

## Create the administrator login

The site database is connected, but no administrator account has been created yet. In the Supabase Dashboard:

1. Open **Authentication → Users → Add user** and create an email/password account for the site administrator.
2. Open **SQL Editor** and run the following statement, replacing the email with the exact account email:

```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb)
  || jsonb_build_object('role', 'admin')
where email = 'admin@example.com';
```

3. Sign in at `/admin/login`.

The application checks `app_metadata.role = admin`. Do not put administrator permissions in the user-editable `user_metadata` field.

## Temporary online link — no GitHub repository needed

This is the fastest way to share a temporary preview. From the extracted project folder:

```powershell
Copy-Item .env.example .env.local
npm install
npx vercel deploy --temporary
```

Vercel builds the Next.js site and prints a temporary live URL and a separate claim URL. Open the live URL to test the site. Unclaimed temporary deployments expire; use the claim URL to keep the project in your Vercel account. The command does not require a GitHub repository or a Vercel login for the first temporary deploy.

## GitHub + Vercel preview URL

GitHub stores the code; Vercel runs the Next.js server and provides the temporary `*.vercel.app` URL. GitHub Pages is not suitable for this app as-is because the app uses Next.js server features and Supabase server-side authentication.

1. On GitHub, create a **private** repository named `homayoun-golestan-site`. Do not initialize it with a README, license or `.gitignore`.
2. Extract the ZIP. Open PowerShell inside the `homayoun-golestan-site` folder and run:

```powershell
git init
git add .
git commit -m "Initial Homayoun Golestan artist website"
git branch -M main
git remote add origin https://github.com/prshgh91/homayoun-golestan-site.git
git push -u origin main
```

The connected GitHub account is `prshgh91`. `.gitignore` excludes `.env.local` and other local environment files.

3. Open <https://vercel.com/new>, connect GitHub and import `homayoun-golestan-site`. Keep Framework Preset = **Next.js** and Root Directory = `./`.
4. In Vercel → Project → Settings → Environment Variables, add:
   - `NEXT_PUBLIC_SUPABASE_URL` = `https://onfwdgwynwvxkgxwnhzw.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` = the publishable key shown in `.env.example`
   - `NEXT_PUBLIC_SITE_URL` = the Vercel URL assigned after deployment
5. Click **Deploy**. Vercel will provide the website URL. Future GitHub pushes can trigger new deployments and branches/PRs can receive preview URLs.
6. In Supabase → Authentication → URL Configuration, set the Site URL and add the Vercel domain to the allowed redirect URLs.

## Database migration for a different, empty Supabase project

The project connected above is already provisioned. **Do not run this migration again on that existing project.** For a separate, empty Supabase project, run both SQL files in `supabase/migrations/` in timestamp order in that project's SQL Editor. They create the application tables, RLS policies, `artist-media` bucket, Storage policies and foreign-key indexes. They do not create any artist works or events.

## Admin content managers

- `/admin/works`: add, edit, publish or delete works.
- `/admin/timeline`: manage confirmed events and milestones.
- `/admin/courses`: manage course descriptions, duration and format.
- `/admin/journal`: write and publish articles.
- `/admin/profile`: update biography, roles and portrait.

Only publish content after titles, years, descriptions and event details have been verified with the artist.

## Scripts

```bash
npm run dev       # local development
npm run typecheck # TypeScript check
npm run build     # production build
npm run start     # production server
```

## Project structure

```text
app/                  Next.js routes and server actions
components/           Public and admin UI
lib/                  Content loaders, auth and Supabase clients
public/images/        Artist portrait, screenshot-derived images and HG logo
supabase/migrations/  Database schema and RLS policies
types/                Shared TypeScript types
```

## Future extensions

Payments, newsletter subscriptions, analytics and course enrollment workflows can be added as separate modules without exposing privileged credentials to the client.
