# Lao Web Studio V9 — Clean Build

V9 is rebuilt from a clean Next.js App Router structure. The public website does not call Supabase or any external API during rendering.

## Routes
- `/` Lao homepage
- `/lo`, `/th`, `/en` localized homepages
- `/api/health` health endpoint
- `/{locale}/admin` safe admin placeholder/auth check

## Deploy to Vercel
1. Create a new GitHub repository, e.g. `lao-web-studio-v9`.
2. Upload the contents of this folder (not the containing ZIP folder).
3. Create a new Vercel project from that repository.
4. Framework preset: Next.js. Build command: `npm run build`.
5. Optional variables: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

The public site works without Supabase variables.
