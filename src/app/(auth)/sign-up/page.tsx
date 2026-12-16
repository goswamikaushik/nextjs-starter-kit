import type { Metadata } from 'next';
import { METADATA, SITE_ROUTES } from '@/constants';
import { SignUp } from '@/features/auth';

export const metadata: Metadata = METADATA[SITE_ROUTES.AUTH.SIGN_UP];

const page = () => {
  return <SignUp />;
};

export default page;
