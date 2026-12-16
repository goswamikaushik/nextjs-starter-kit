import type { Metadata } from 'next';
import { METADATA, SITE_ROUTES } from '@/constants';
import { ForgotPassword } from '@/features/auth';

export const metadata: Metadata = METADATA[SITE_ROUTES.AUTH.FORGOT_PASSWORD];

const page = () => <ForgotPassword />;

export default page;
