export default function robots() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://lao-web-studio-v9.vercel.app';
  return { rules: { userAgent: '*', allow: '/', disallow: ['/lo/admin', '/th/admin', '/en/admin'] }, sitemap: `${base}/sitemap.xml` };
}
