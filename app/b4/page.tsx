import type { Metadata, Viewport } from 'next';
import s from './b4.module.css';
import { LEVELUP } from './levelup';

/* /b4: Level Up Gaming Lounge (Two Tanks) business card. Opened by tapping / scanning their NFC + QR card. Details in ./levelup.ts */

export const metadata: Metadata = {
  title: { absolute: 'Level Up Gaming Lounge | Play. Compete. Level Up.' },
  description: 'Level Up Gaming Lounge, Two Tanks, Mumbai. Instagram, Google review, save contact, WhatsApp and directions.',
  robots: { index: false },
};
export const viewport: Viewport = { themeColor: '#05030c', colorScheme: 'dark' };

export default function Page() {
  const wa = LEVELUP.phone.replace(/\D/g, '');
  return (
    <div className={s.page}>
      <main className={s.card}>
        <header className={s.hero}>
          <i className={`${s.glow} ${s.glowL}`} aria-hidden="true" />
          <i className={`${s.glow} ${s.glowR}`} aria-hidden="true" />
          <span className={`${s.slash} ${s.slashL}`} aria-hidden="true">
            <i /><i /><i />
          </span>
          <span className={`${s.slash} ${s.slashR}`} aria-hidden="true">
            <i /><i /><i />
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={s.logo} src="/b4/logo.webp" alt="Level Up Gaming Lounge" width={480} height={317} />
          <p className={s.tags}>
            <span>PLAY</span>
            <b />
            <span>COMPETE</span>
            <b />
            <span>LEVEL UP</span>
          </p>
        </header>

        <div className={s.content}>
          <p className={s.eyebrow}>GAMING LOUNGE · TWO TANKS</p>
          <h1 className={s.name}>Level Up</h1>

          <a className={`${s.action} ${s.save}`} href={LEVELUP.vcfPath} type="text/vcard">
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <rect x="2" y="3" width="20" height="18" rx="3" />
              <circle cx="12" cy="9" r="2.5" />
              <path d="M7 17v-1a5 5 0 0 1 10 0v1" />
            </svg>
            <span className={s.sep} />
            Save Contact
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
            </svg>
          </a>
          <p className={s.notice}>Open the contact file, then choose Create New Contact or Add to Contacts.</p>

          <a className={`${s.action} ${s.insta}`} href={LEVELUP.instagram} target="_blank" rel="noopener noreferrer">
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4.2" />
              <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" />
            </svg>
            <span className={s.sep} />
            Follow on Instagram
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </a>

          <a className={`${s.action} ${s.review}`} href={LEVELUP.review} target="_blank" rel="noopener noreferrer">
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" />
            </svg>
            <span className={s.sep} />
            Leave a Google Review
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </a>
          <p className={s.notice}>Enjoyed your session? A quick review helps us a lot.</p>

          <div className={s.address}>
            <svg className={`${s.ico} ${s.pin}`} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <section>
              <h2>Visit Us</h2>
              <p>{LEVELUP.address}</p>
              <a className={s.directions} href={LEVELUP.maps} target="_blank" rel="noopener noreferrer">
                Get Directions ↗
              </a>
            </section>
          </div>

          <a className={`${s.action} ${s.wa}`} href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer">
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20l1.2-4.5a8.5 8.5 0 1 1 16.3-4Z" />
              <path d="M8 7.5c-.8 0-1 1-.8 2 .6 3 3.4 5.6 6.4 6.2 1 .2 2-.3 2-1l-2.1-1.4-1 1c-1.6-.6-2.8-1.8-3.4-3.4l1-1-1.3-2.4Z" />
            </svg>
            <span className={s.sep} />
            Chat on WhatsApp
          </a>

          <a className={`${s.action} ${s.call}`} href={`tel:${LEVELUP.phone}`}>
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" />
            </svg>
            <span className={s.sep} />
            Call Level Up
          </a>

          <div className={s.footer}>Press start</div>
        </div>
      </main>
    </div>
  );
}
