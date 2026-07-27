import HomePage from '@/components/HomePage';
import { getDictionary, isLocale, locales } from '@/lib/i18n';
import { notFound } from 'next/navigation';

export const dynamic = 'force-static';
export function generateStaticParams() { return locales.map(locale => ({ locale })); }

export default async function LocalePage({ params }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <HomePage locale={locale} t={getDictionary(locale)} />;
}
