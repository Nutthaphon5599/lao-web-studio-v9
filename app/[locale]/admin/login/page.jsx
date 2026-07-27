import { isLocale } from '@/lib/i18n';
import { notFound } from 'next/navigation';

export default async function LoginPage({ params }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <main className="adminShell"><section className="adminCard"><img src="/logo.png" width="90" height="90" alt="Lao Web Studio"/><h1>Admin Login</h1><p>The public website is ready. Connect Supabase environment variables before enabling authentication.</p><a className="button primary" href={`/${locale}`}>Back to website</a></section></main>;
}
