# Lao Web Studio V9.1

Production-safe Next.js website based on the V9 deployment that already works on Netlify.

## Added in V9.1
- Professional redesigned landing page
- Real Tum Pa Guay Restaurant portfolio project
- Lao, Thai and English content
- Pricing packages and project process
- WhatsApp quote form (no database required)
- Facebook and phone contact links
- SEO metadata, Open Graph, JSON-LD, robots.txt and sitemap.xml
- Improved mobile layout
- Safe placeholder Admin route for future Supabase integration

## Netlify settings
- Base directory: leave blank
- Build command: `npm run build`
- Publish directory: `.next`
- Functions directory: `netlify/functions`

## Environment variables
Set this after renaming or connecting a custom domain:

`NEXT_PUBLIC_SITE_URL=https://your-domain.netlify.app`

Optional:

`NEXT_PUBLIC_FACEBOOK_URL=https://www.facebook.com/your-page`

## Rename the Netlify URL
Netlify dashboard → Domain management → Production domains → Options → Edit site name.
Suggested site name: `lao-web-studio` or `laowebstudio`.

## Admin phase
The public website deliberately works without Supabase. Admin/CMS can be enabled later by adding Supabase authentication and database tables without changing the public deployment strategy.
