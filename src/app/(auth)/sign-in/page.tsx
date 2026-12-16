import type { Metadata } from 'next';
import { METADATA, SITE_ROUTES } from '@/constants';
import { SignIn } from '@/features/auth';

export const metadata: Metadata = METADATA[SITE_ROUTES.AUTH.SIGN_IN];

const page = () => {
  return <SignIn />;
};

export default page;
