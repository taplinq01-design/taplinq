import type { Viewport } from 'next';
import MindworkCard, { mindworkMetadata } from '../b11/MindworkCard';
import { SURESH } from '../b11/mindwork';

/* /b12: MINDWORK TECHNOLOGIES card, opened by tapping / scanning the NFC + QR card. */

export const metadata = mindworkMetadata(SURESH);
export const viewport: Viewport = { themeColor: '#080d1f', colorScheme: 'dark' };

export default function Page() {
  return <MindworkCard person={SURESH} />;
}
