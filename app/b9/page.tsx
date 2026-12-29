import type { Metadata, Viewport } from 'next';
import s from './b9.module.css';
import { MULTIWORLD } from './sandeep';

/* /b9: MULTIWORLD business card of Sandeep Jain (Authorised Partner). Opened by tapping / scanning their NFC + QR card. Details in ./sandeep.ts */

export const metadata: Metadata = {
  title: { absolute: 'Sandeep Jain | MULTIWORLD, Refurbished Laptops' },
  description: 'MULTIWORLD, Grant Road, Mumbai. WhatsApp channel, save contact, WhatsApp chat, call and directions.',
  robots: { index: false },
};
export const viewport: Viewport = { themeColor: '#080d1f', colorScheme: 'dark' };

export default function Page() {
  const wa = MULTIWORLD.phone.replace(/\D/g, '');
  return (
    <div className={s.page}>
      <main className={s.card}>
        <header className={s.hero}>
          <p className={s.place}>GRANT ROAD · MUMBAI</p>
          <h1 className={s.name}>MULTIWORLD</h1>
          <p className={s.role}>AUTHORISED PARTNER</p>
          <p className={s.owner}>SANDEEP JAIN</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={s.laptop} src="/b9/charger.webp" alt="Laptop charger adapter" width={900} height={534} />
        </header>

        <div className={s.content}>
          <p className={s.sub}>Refurbished Laptops</p>

          <a className={`${s.action} ${s.save}`} href={MULTIWORLD.vcfPath} type="text/vcard">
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

          <a className={`${s.action} ${s.channel}`} href={MULTIWORLD.channel} target="_blank" rel="noopener noreferrer">
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="2.2" />
              <path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2" />
            </svg>
            <span className={s.sep} />
            WhatsApp Channel
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </a>
          <p className={s.notice}>Get new laptop arrivals and offers straight on WhatsApp.</p>

          <div className={s.address}>
            <svg className={`${s.ico} ${s.pin}`} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <section>
              <h2>Visit Us</h2>
              <p>{MULTIWORLD.address}</p>
              <a className={s.directions} href={MULTIWORLD.maps} target="_blank" rel="noopener noreferrer">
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

          <a className={`${s.action} ${s.call}`} href={`tel:${MULTIWORLD.phone}`}>
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" />
            </svg>
            <span className={s.sep} />
            Call MULTIWORLD
          </a>

          <div className={s.footer}>Tap · Connect · Visit</div>
        </div>
      </main>
    </div>
  );
}
