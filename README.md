# Jennis Fragrance website

Next.js + Tailwind CSS + Supabase (database, photo storage, admin login).

## 1. Run the site (works right away, using data/products.json)
    npm install
    npm run dev          # http://localhost:3000

## 2. Connect Supabase (one-time)
1. Create a free account and a **New project** at supabase.com. Save the database password somewhere safe.
2. In the project: **SQL Editor > New query**, paste all of `supabase/schema.sql`, click **Run**.
3. Copy `.env.local.example` to `.env.local` and fill in the three values from **Project Settings > API**.
4. **Authentication > Users > Add user**: create the login (email + password) for the admin. Tick "Auto confirm".
5. **Authentication > Sign In / Providers**: turn **off** "Allow new users to sign up" so strangers cannot create accounts.
6. In the SQL Editor run (use the same email as step 4):
       insert into public.admin_emails (email) values ('that-email@example.com');
7. Load the 23 starter products and photos:
       npm run seed
8. Restart `npm run dev`. The shop now reads from Supabase. Log in at `/admin`.

## Where to change things
- Logo files: `public/brand/` (favicon is `app/icon.png`)
- Brand colours and fonts: `app/globals.css` (the `@theme` block)
- Phone / WhatsApp number and tagline: `lib/config.ts`
- Home page: `app/page.tsx`; product card: `components/ProductCard.tsx`
- Admin dashboard: `app/admin/`; database setup: `supabase/schema.sql`

## Security notes
- `SUPABASE_SERVICE_ROLE_KEY` is only for `npm run seed` on your computer. Never deploy it, share it or commit it (`.env*` is already git-ignored).
- Only emails listed in `admin_emails` can change products, even if someone else obtains a login.

## Deploying (Vercel)
Push to GitHub, import the repo in Vercel, and add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` as environment variables (not the service key).
