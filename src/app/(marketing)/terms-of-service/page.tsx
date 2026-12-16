import type { Metadata } from 'next';
import { METADATA, SITE_ROUTES } from '@/constants';
import { TermsOfService } from '@/features/marketing';

export const metadata: Metadata = METADATA[SITE_ROUTES.MARKETING.TERMS_OF_SERVICE];

const page = () => {
  return <TermsOfService />;
};

export default page;
