import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-sans',
});

// Display font for headlines and big numbers
const coolvetica = localFont({
  src: './fonts/Coolvetica-Rg.otf',
  weight: '400',
  display: 'swap',
  variable: '--font-display',
});

// Accent font for highlighted words ("one tap.", "five stars")
const griffiths = localFont({
  src: './fonts/Griffiths.otf',
  weight: '400',
  display: 'swap',
  variable: '--font-accent',
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Taplinq: Get more Google reviews with one tap',
    template: '%s · Taplinq',
  },
  description:
    'NFC + QR tap cards for cafes and restaurants in Mumbai. Customers tap their phone and your Google review page opens instantly.',
  openGraph: {
    title: 'Taplinq: Get more Google reviews with one tap',
    description: 'NFC + QR tap cards for cafes and restaurants. One tap opens your Google review page.',
    siteName: 'Taplinq',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: '#050B14',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${coolvetica.variable} ${griffiths.variable}`}>
      <body>{children}</body>
    </html>
  );
}
