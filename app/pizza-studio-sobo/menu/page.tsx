import type { Metadata, Viewport } from 'next';
import MenuClient from './MenuClient';

/* /pizza-studio-sobo/menu: chef photo for a couple of seconds, then the interactive digital menu. Dishes live in ./menu-data.ts */

export const metadata: Metadata = {
  title: { absolute: 'Menu | Pizza Studio SOBO' },
  description: 'Pizza Studio SOBO digital menu: pizzas, panuzzo, starters, artisan bakes and more, with prices.',
  robots: { index: false },
};
export const viewport: Viewport = { themeColor: '#0b2a5b', colorScheme: 'light' };

export default function Page() {
  return <MenuClient />;
}
