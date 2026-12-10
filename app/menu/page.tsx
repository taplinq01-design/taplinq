import type { Metadata, Viewport } from 'next';
import { Fredoka, Pacifico } from 'next/font/google';
import { CraveMenu } from './CraveMenu';

/* /menu: digital menu for Crave Crumbs. Items and prices live in ./menu-data.ts */

const fredoka = Fredoka({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--cc-round' });
const pacifico = Pacifico({ subsets: ['latin'], weight: '400', variable: '--cc-script' });

export const metadata: Metadata = {
  title: { absolute: 'Menu | Crave Crumbs' },
  description: 'Crave Crumbs menu: loaded fries, Crave Bowls and signature dessert bowls. Crunch more, crave more.',
  robots: { index: false },
};

export const viewport: Viewport = { themeColor: '#1b2a7a', colorScheme: 'light' };

export default function Page() {
  return <CraveMenu fontClass={`${fredoka.variable} ${pacifico.variable}`} />;
}
