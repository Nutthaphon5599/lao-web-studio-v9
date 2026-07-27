import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://lao-web-studio-v9.vercel.app';
export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Lao Web Studio', template: '%s | Lao Web Studio' },
  description: 'Professional websites and digital solutions for businesses in Laos.',
  icons: { icon: '/logo.png', apple: '/logo.png' },
  openGraph: { title: 'Lao Web Studio', description: 'Professional websites for businesses in Laos', images: ['/logo.png'] }
};

export default function RootLayout({ children }) {
  return <html lang="lo"><body>{children}</body></html>;
}
