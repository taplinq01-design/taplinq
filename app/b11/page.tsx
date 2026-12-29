import type { Viewport } from 'next';
import MindworkCard, { mindworkMetadata } from './MindworkCard';
import { SANDEEP } from './mindwork';

/* /b11: MINDWORK TECHNOLOGIES card, opened by tapping / scanning the NFC + QR card. */

export const metadata = mindworkMetadata(SANDEEP);
export const viewport: Viewport = { themeColor: '#080d1f', colorScheme: 'dark' };

export default function Page() {
  return <MindworkCard person={SANDEEP} />;
}
