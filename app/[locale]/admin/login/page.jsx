import { isLocale } from '@/lib/i18n';
import { notFound, redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import AdminLogin from '@/components/AdminLogin';

export default async function LoginPage({ params }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const supabase = await createSupabaseServerClient();
  if (supabase) {
    const { data } = await supabase.auth.getUser();
    if (data?.user) redirect(`/${locale}/admin`);
  }
  return <main className="adminShell"><section className="adminCard">
    <img src="/logo.png" width="90" height="90" alt="Lao Web Studio"/>
    <h1>Admin Login</h1><p>Sign in with the admin account created in Supabase Authentication.</p>
    <AdminLogin locale={locale}/><a href={`/${locale}`}>← Back to website</a>
  </section></main>;
}
