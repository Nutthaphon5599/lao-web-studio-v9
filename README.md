# Lao Web Studio V9.3 — Customer System

V9.3 extends the stable Netlify V9.2 marketing site with Supabase-backed customer management.

## Included
- Public quotation form saves a customer, quotation and contact message.
- Supabase tables: `customers`, `quotations`, `projects`, `contact_messages`.
- Email/password admin login.
- Admin dashboard with live database records and refresh button.
- Row Level Security: anonymous visitors may insert only; authenticated users may manage records.
- Public pages still render when Supabase is not configured, avoiding a blank-site failure.

## Supabase setup
1. Create a Supabase project.
2. Open **SQL Editor** and run `supabase/schema.sql`.
3. In **Authentication > Users**, create the admin account.
4. In Netlify, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Trigger a new deploy without cache.
6. Open `/lo/admin/login`, `/th/admin/login`, or `/en/admin/login`.

## Netlify settings
- Build command: `npm run build`
- Publish directory: `.next`

Never place the Supabase service-role key in a `NEXT_PUBLIC_` environment variable.
