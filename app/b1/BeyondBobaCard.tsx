import type { Metadata, Viewport } from 'next';
import s from './b1.module.css';

/*
 * Shared Beyond Boba digital business card, used by /b1, /b2, ...
 * Each page passes a BeyondBobaPerson; the matching contact file uses beyondBobaVcard().
 */

export type BeyondBobaPerson = {
  first: string;
  last: string;
  /** E.164, e.g. +919322205557 */
  phone: string;
  /** Path of this person's contact file, e.g. /b1/vijay-nandu.vcf */
  vcfPath: string;
};

const ORG = 'Panchsheel Food and Beverages';
const ADDRESS = 'Shop No. 5, Tara Baug, Raja Rammohan Rai Marg, Charni Road, Mumbai – 400 004.';
const MAPS =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('Beyond Boba Shop No. 5 Tara Baug Raja Rammohan Rai Marg Charni Road Mumbai 400004');

export const beyondBobaViewport: Viewport = { themeColor: '#111111', colorScheme: 'light' };

export function beyondBobaMetadata(p: BeyondBobaPerson): Metadata {
  const name = `${p.first} ${p.last}`;
  return {
    title: { absolute: `${name} | Beyond Boba` },
    description: `${name}, Beyond Boba (${ORG}), Charni Road, Mumbai. Save contact, WhatsApp and directions.`,
    robots: { index: false },
  };
}

/** vCard 3.0 text for the "Save Contact" button. */
export function beyondBobaVcard(p: BeyondBobaPerson) {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${p.last};${p.first};;;`,
    `FN:${p.first} ${p.last}`,
    `ORG:${ORG}`,
    `TEL;TYPE=CELL,VOICE:${p.phone}`,
    'ADR;TYPE=WORK:;;Shop No. 5\\, Tara Baug\\, Raja Rammohan Rai Marg\\, Charni Road;Mumbai;Maharashtra;400004;India',
    'NOTE:Beyond Boba',
    'END:VCARD',
    '',
  ].join('\r\n');
}

export function vcardResponse(text: string, filename: string) {
  return new Response(text, {
    headers: {
      'Content-Type': 'text/vcard; charset=utf-8',
      'Content-Disposition': `inline; filename="${filename}"`,
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
}

export function BeyondBobaCard({ person: p }: { person: BeyondBobaPerson }) {
  const name = `${p.first} ${p.last}`;
  const wa = p.phone.replace(/\D/g, '');
  return (
    <div className={s.page}>
      <main className={s.card}>
        <header className={s.hero}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={s.boba} src="/b1/beyond-boba.webp" alt="Beyond Boba" width={900} height={280} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={s.panch} src="/b1/panchsheel.webp" alt={ORG} width={432} height={231} />
          <svg className={s.cup} viewBox="0 0 90 135" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 48a27 27 0 0 1 54 0M12 48h66v12H12zM19 60l8 64h36l8-64M49 48l8-43h10l-8 43" />
            <circle cx="36" cy="91" r="5" />
            <circle cx="52" cy="83" r="5" />
            <circle cx="57" cy="105" r="5" />
            <circle cx="38" cy="112" r="5" />
          </svg>
          <svg className={s.wave} viewBox="0 0 460 62" preserveAspectRatio="none" aria-hidden="true">
            <path fill="#c0a591" d="M0 25C150-62 285 82 460 40V62H0Z" />
            <path fill="#faf6f1" d="M0 39C157-40 291 94 460 38V62H0Z" />
          </svg>
        </header>

        <div className={s.content}>
          <p className={s.eyebrow}>YOUR POINT OF CONTACT</p>
          <h1 className={s.name}>{name}</h1>

          <a className={`${s.action} ${s.save}`} href={p.vcfPath} type="text/vcard">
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
              <h2>Visit Our Café</h2>
              <p>{ADDRESS}</p>
              <a className={s.directions} href={MAPS} target="_blank" rel="noopener noreferrer">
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

          <a className={`${s.action} ${s.call}`} href={`tel:${p.phone}`}>
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" />
            </svg>
            <span className={s.sep} />
            Call {p.first}
          </a>

          <div className={s.footer}>Powered by Beyond Boba</div>
        </div>
      </main>
    </div>
  );
}
