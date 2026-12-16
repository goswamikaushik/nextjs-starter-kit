import type { Metadata } from 'next';
import { METADATA, SITE_ROUTES } from '@/constants';
import { Charts } from '@/features/app';

export const metadata: Metadata = METADATA[SITE_ROUTES.APP.CHARTS];

const page = () => <Charts />;
export default page;
