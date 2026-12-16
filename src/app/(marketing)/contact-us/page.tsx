import type { Metadata } from 'next';
import { METADATA, SITE_ROUTES } from '@/constants';
import { ContactUs } from '@/features/marketing';

export const metadata: Metadata = METADATA[SITE_ROUTES.MARKETING.CONTACT_US];

const page = () => {
  return <ContactUs />;
};

export default page;
