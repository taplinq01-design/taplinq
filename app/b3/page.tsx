import type { Metadata, Viewport } from 'next';
import s from './b3.module.css';
import { CRAVE } from './crave';

/* /b3: Crave Crumbs (Tardeo) business card. Opened by tapping / scanning their NFC + QR card. Details in ./crave.ts */

export const metadata: Metadata = {
  title: { absolute: 'Crave Crumbs | Waffles, Snacks & More' },
  description: `Crave Crumbs, Tardeo, Mumbai. View the menu, save contact, WhatsApp and directions.`,
  robots: { index: false },
};
export const viewport: Viewport = { themeColor: '#0d0907', colorScheme: 'light' };

export default function Page() {
  const wa = CRAVE.phone.replace(/\D/g, '');
  return (
    <div className={s.page}>
      <main className={s.card}>
        <header className={s.hero}>
          <svg className={s.dripTop} viewBox="0 0 200 70" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 0h200v18c-18 0-22 14-38 14s-18-20-36-20-16 30-34 30S72 14 54 14 34 52 18 52 6 30 0 30Z" />
          </svg>
          <span className={`${s.spark} ${s.sparkL}`} aria-hidden="true">
            <i /><i /><i />
          </span>
          <span className={`${s.spark} ${s.sparkR}`} aria-hidden="true">
            <i /><i /><i />
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={s.logo} src="/b3/logo.webp" alt="Crave Crumbs" width={360} height={360} />
          <p className={s.tags}>
            <span>WAFFLES</span>
            <b />
            <span>SNACKS</span>
            <b />
            <span>MORE</span>
          </p>
          <svg className={s.wave} viewBox="0 0 460 62" preserveAspectRatio="none" aria-hidden="true">
            <path fill="#b8692a" d="M0 25C150-62 285 82 460 40V62H0Z" />
            <path fill="#fbf5ec" d="M0 39C157-40 291 94 460 38V62H0Z" />
          </svg>
        </header>

        <div className={s.content}>
          <p className={s.eyebrow}>CRUNCH MORE · CRAVE MORE</p>
          <h1 className={s.name}>Crave Crumbs</h1>

          <a className={`${s.action} ${s.menu}`} href={CRAVE.menuPdf} target="_blank" rel="noopener">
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

          <a className={`${s.action} ${s.save}`} href={CRAVE.vcfPath} type="text/vcard">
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

          <div className={s.address}>
            <svg className={`${s.ico} ${s.pin}`} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <section>
              <h2>Visit Us</h2>
              <p>{CRAVE.address}</p>
              <a className={s.directions} href={CRAVE.maps} target="_blank" rel="noopener noreferrer">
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

          <a className={`${s.action} ${s.call}`} href={`tel:${CRAVE.phone}`}>
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" />
            </svg>
            <span className={s.sep} />
            Call Crave Crumbs
          </a>

          <div className={s.footer}>Loaded with goodness</div>
        </div>
      </main>
    </div>
  );
}
