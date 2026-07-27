import { isLocale } from '@/lib/i18n';
import { notFound, redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import AdminDashboard from '@/components/AdminDashboard';

export const dynamic = 'force-dynamic';
export default async function AdminPage({ params }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const supabase = await createSupabaseServerClient();
  if (!supabase) return <main className="adminShell"><section className="adminCard"><h1>Supabase not configured</h1><p>Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in Netlify, then redeploy.</p><a className="button primary" href={`/${locale}`}>Back</a></section></main>;
  const { data: auth } = await supabase.auth.getUser();
  if (!auth?.user) redirect(`/${locale}/admin/login`);

  const [customers, quotations, projects, messages] = await Promise.all([
    supabase.from('customers').select('*').order('created_at',{ascending:false}).limit(200),
    supabase.from('quotations').select('*, customers(name,email,phone)').order('created_at',{ascending:false}).limit(200),
    supabase.from('projects').select('*, customers(name,email)').order('created_at',{ascending:false}).limit(200),
    supabase.from('contact_messages').select('*').order('created_at',{ascending:false}).limit(200)
  ]);
  const firstError=[customers.error,quotations.error,projects.error,messages.error].find(Boolean);
  if(firstError) return <main className="adminShell"><section className="adminCard"><h1>Database setup required</h1><p>{firstError.message}</p><p>Run the file <code>supabase/schema.sql</code> in Supabase SQL Editor.</p></section></main>;
  return <AdminDashboard locale={locale} userEmail={auth.user.email} initial={{customers:customers.data||[],quotations:quotations.data||[],projects:projects.data||[],messages:messages.data||[]}}/>;
}
