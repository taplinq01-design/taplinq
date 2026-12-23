import type { Metadata, Viewport } from 'next';
import s from './dosa.module.css';
import { DOSA } from './dosa';

/* /dosa-corner: Dosa Corner (Bohri Mohalla) NFC card page. The printed card uses /r15, which forwards here. Details in ./dosa.ts */

export const metadata: Metadata = {
  title: { absolute: 'Dosa Corner | Bhori Mohalla' },
  description: 'Dosa Corner, Bohri Mohalla, Mumbai. View the menu, leave a Google review, save contact, WhatsApp, call and directions.',
  robots: { index: false },
};
export const viewport: Viewport = { themeColor: '#000000', colorScheme: 'light' };

export default function Page() {
  const wa = DOSA.phone.replace(/\D/g, '');
  return (
    <div className={s.page}>
      <main className={s.card}>
        <header className={s.hero}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={s.logo} src="/dosa-corner/logo.webp" alt="Dosa Corner, Bhori Mohalla" width={724} height={543} />
          <svg className={s.wave} viewBox="0 0 460 62" preserveAspectRatio="none" aria-hidden="true">
            <path fill="#ffd400" d="M0 25C150-62 285 82 460 40V62H0Z" />
            <path fill="#fffbea" d="M0 39C157-40 291 94 460 38V62H0Z" />
          </svg>
        </header>

        <div className={s.content}>
          <p className={s.eyebrow}>SOUTH INDIAN · BHORI MOHALLA</p>
          <h1 className={s.name}>Dosa Corner</h1>

          <a className={`${s.action} ${s.menu}`} href={DOSA.menuPdf} target="_blank" rel="noopener">
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 3h10l4 4v14H5z" />
              <path d="M15 3v4h4M8.5 11h7M8.5 14.5h7M8.5 18h4" />
            </svg>
            <span className={s.sep} />
            View Menu
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </a>
          <p className={s.notice}>Opens our full menu (PDF) with prices.</p>

          <a className={`${s.action} ${s.review}`} href={DOSA.review} target="_blank" rel="noopener noreferrer">
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" />
            </svg>
            <span className={s.sep} />
            Leave a Google Review
          </a>

          <a className={`${s.action} ${s.save}`} href={DOSA.vcfPath} type="text/vcard">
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

          {DOSA.instagram ? (
            <a className={`${s.action} ${s.insta}`} href={DOSA.instagram} target="_blank" rel="noopener noreferrer">
              <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.2" cy="6.8" r="0.8" />
              </svg>
              <span className={s.sep} />
              Follow on Instagram
            </a>
          ) : null}

          <div className={s.address}>
            <svg className={`${s.ico} ${s.pin}`} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <section>
              <h2>Visit Us</h2>
              <p>{DOSA.address}</p>
              <a className={s.directions} href={DOSA.maps} target="_blank" rel="noopener noreferrer">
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

          <a className={`${s.action} ${s.call}`} href={`tel:${DOSA.phone}`}>
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" />
            </svg>
            <span className={s.sep} />
            Call Dosa Corner
          </a>

          <div className={s.footer}>Hot &amp; fresh, every day</div>
        </div>
      </main>
    </div>
  );
}
