import type { Metadata } from 'next';
import { METADATA, SITE_ROUTES } from '@/constants';
import { Dashboard } from '@/features/app';

export const metadata: Metadata = METADATA[SITE_ROUTES.APP.DASHBOARD];

export default function Page() {
  return <Dashboard />;
}
