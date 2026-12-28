import type { Metadata, Viewport } from 'next';
import s from './pizza.module.css';
import { PIZZA } from './pizza';

/* /pizza-studio-sobo: Pizza Studio SOBO NFC card page. The printed card uses /r16, which forwards here. Details in ./pizza.ts */

export const metadata: Metadata = {
  title: { absolute: 'Pizza Studio SOBO | by Haq_se_chef' },
  description: 'Pizza Studio SOBO, Charni Road, Mumbai. View the menu, leave a Google review, follow on Instagram, save contact and WhatsApp.',
  robots: { index: false },
};
export const viewport: Viewport = { themeColor: '#dbdade', colorScheme: 'light' };

export default function Page() {
  const wa = PIZZA.phone.replace(/\D/g, '');
  return (
    <div className={s.page}>
      <main className={s.card}>
        <header className={s.hero}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={s.logo} src="/pizza-studio-sobo/logo.webp" alt="Pizza Studio SOBO by Haq_se_chef" width={950} height={950} />
          <svg className={s.wave} viewBox="0 0 460 62" preserveAspectRatio="none" aria-hidden="true">
            <path fill="#1456a6" d="M0 25C150-62 285 82 460 40V62H0Z" />
            <path fill="#f7f8fb" d="M0 39C157-40 291 94 460 38V62H0Z" />
          </svg>
        </header>

        <div className={s.content}>
          <p className={s.eyebrow}>BY HAQ_SE_CHEF</p>
          <h1 className={s.name}>Pizza Studio SOBO</h1>

          <a className={`${s.action} ${s.menu}`} href={PIZZA.menuPage}>
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 3h10l4 4v14H5z" />
              <path d="M15 3v4h4M8.5 11h7M8.5 14.5h7M8.5 18h4" />
            </svg>
            <span className={s.sep} />
            View Menu
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <p className={s.notice}>Opens our digital menu with prices.</p>

          <a className={`${s.action} ${s.review}`} href={PIZZA.review} target="_blank" rel="noopener noreferrer">
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" />
            </svg>
            <span className={s.sep} />
            Leave a Google Review
          </a>

          <a className={`${s.action} ${s.insta}`} href={PIZZA.instagram} target="_blank" rel="noopener noreferrer">
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.2" cy="6.8" r="0.8" />
            </svg>
            <span className={s.sep} />
            Follow on Instagram
          </a>

          <a className={`${s.action} ${s.save}`} href={PIZZA.vcfPath} type="text/vcard">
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

          <a className={`${s.action} ${s.pay}`} href={PIZZA.paymentQr} download="Pizza-Studio-SOBO-Payment-QR.jpg">
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <path d="M14 14h3v3h-3zM20 14v1M14 20h1M17 20h4v-2" />
            </svg>
            <span className={s.sep} />
            Download Payment QR
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
            </svg>
          </a>
          <p className={s.notice}>Saves our UPI QR to your phone. Open it in any payment app to pay.</p>

          <div className={s.address}>
            <svg className={`${s.ico} ${s.pin}`} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <section>
              <h2>Bookmark us for your next visit</h2>
              <p>{PIZZA.address}</p>
              <a className={s.directions} href={PIZZA.maps} target="_blank" rel="noopener noreferrer">
                Open in Google Maps ↗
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

          <div className={s.footer}>Fresh from the wood-fired oven</div>
        </div>
      </main>
    </div>
  );
}
