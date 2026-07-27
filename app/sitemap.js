export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://lao-web-studio-v9.vercel.app';
  return ['', '/lo', '/th', '/en'].map(path => ({ url: `${base}${path}`, lastModified: new Date(), changeFrequency: 'monthly', priority: path ? 0.9 : 1 }));
}
