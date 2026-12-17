import type { Metadata } from 'next';
import './globals.css';
import { METADATA, SITE_ROUTES } from '@/constants';
import { Geist } from 'next/font/google';
import { ThemeProvider } from '@/components/common';
import { cn } from 'cn';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = METADATA[SITE_ROUTES.MARKETING.HOME];

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn('h-full', 'antialiased', 'font-sans', geist.variable)}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
