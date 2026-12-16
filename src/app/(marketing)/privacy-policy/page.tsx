import type { Metadata } from 'next';
import { METADATA, SITE_ROUTES } from '@/constants';
import { PrivacyPolicy } from '@/features/marketing';

export const metadata: Metadata = METADATA[SITE_ROUTES.MARKETING.PRIVACY_POLICY];

const page = () => {
  return <PrivacyPolicy />;
};

export default page;
