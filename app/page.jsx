import HomePage from '@/components/HomePage';
import { getDictionary } from '@/lib/i18n';

export const dynamic = 'force-static';
export default function RootPage() {
  return <HomePage locale="lo" t={getDictionary('lo')} />;
}
