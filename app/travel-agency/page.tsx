import type { Metadata, Viewport } from 'next';
import s from './travel.module.css';

/*
 * /travel-agency: Hiralal Jain, Travel Agency (buses). Opened by scanning the QR on his business card.
 * Contact buttons (call, WhatsApp, save contact, ...) will be added once the details are supplied.
 */

export const metadata: Metadata = {
  title: { absolute: 'Hiralal Jain | Travel Agency (Buses)' },
  description: 'Hiralal Jain, travel agency for bus bookings.',
  robots: { index: false },
};
export const viewport: Viewport = { themeColor: '#0b1530', colorScheme: 'light' };

export default function Page() {
  return (
    <div className={s.page}>
      <main className={s.card}>
        <header className={s.hero}>
          <svg className={s.bus} viewBox="0 0 230 112" aria-hidden="true">
            <rect x="0" y="0" width="230" height="84" rx="16" fill="#ffb400" />
            <rect x="6" y="46" width="218" height="5" fill="#0b1530" />
            {[0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x={12 + i * 33} y="12" width="27" height="29" rx="5" fill="#0b1530" />
            ))}
            <rect x="182" y="12" width="40" height="52" rx="6" fill="#0b1530" />
            <circle cx="224" cy="62" r="3.5" fill="#fff" />
            {[50, 170].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy="84" r="23" fill="#0b1530" />
                <circle cx={cx} cy="84" r="18" fill="#1f2433" />
                <circle cx={cx} cy="84" r="8" fill="#fff" />
              </g>
            ))}
          </svg>
          <svg className={s.wave} viewBox="0 0 460 62" preserveAspectRatio="none" aria-hidden="true">
            <path fill="#ffb400" d="M0 25C150-62 285 82 460 40V62H0Z" />
            <path fill="#f8f9fc" d="M0 39C157-40 291 94 460 38V62H0Z" />
          </svg>
        </header>

        <div className={s.content}>
          <p className={s.eyebrow}>TRAVEL AGENCY · BUS BOOKINGS</p>
          <h1 className={s.name}>Hiralal Jain</h1>
          <p className={s.soon}>More details and contact buttons are coming soon.</p>
          <div className={s.footer}>Tap · Connect · Travel</div>
        </div>
      </main>
    </div>
  );
}
