import { isLocale } from '@/lib/i18n';
import { notFound } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export default async function AdminPage({ params }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const supabase = await createSupabaseServerClient();
  if (!supabase) return <main className="adminShell"><section className="adminCard"><h1>Admin not configured</h1><p>Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel, then redeploy.</p><a className="button primary" href={`/${locale}`}>Back to website</a></section></main>;
  const { data } = await supabase.auth.getUser();
  if (!data?.user) return <main className="adminShell"><section className="adminCard"><h1>Login required</h1><a className="button primary" href={`/${locale}/admin/login`}>Go to login</a></section></main>;
  return <main className="adminShell"><section className="adminCard"><h1>Admin Dashboard</h1><p>Signed in as {data.user.email}</p><a className="button primary" href={`/${locale}`}>View website</a></section></main>;
}
