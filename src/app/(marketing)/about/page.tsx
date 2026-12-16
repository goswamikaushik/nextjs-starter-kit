import type { Metadata } from 'next';
import { METADATA, SITE_ROUTES } from '@/constants';
import { About } from '@/features/marketing';

export const metadata: Metadata = METADATA[SITE_ROUTES.MARKETING.ABOUT];

const page = () => {
  return <About />;
};

export default page;
