import type { Metadata } from 'next';
import { METADATA, SITE_ROUTES } from '@/constants';
import { Profile } from '@/features/app';

export const metadata: Metadata = METADATA[SITE_ROUTES.APP.PROFILE];

const page = () => {
  return <Profile />;
};

export default page;
