import type { Metadata } from 'next';
import s from './b11.module.css';
import { MINDWORK, type MindworkPerson } from './mindwork';

/* Shared MINDWORK TECHNOLOGIES business-card page: /b11, /b12, /b13. Details in ./mindwork.ts */

export function mindworkMetadata(person: MindworkPerson): Metadata {
  return {
    title: { absolute: `${person.name} | MINDWORK TECHNOLOGIES, Laptops, Battery & Adapters` },
    description:
      'MINDWORK TECHNOLOGIES, Vashi Plaza, Navi Mumbai: laptops, battery, adapters, cables and antivirus. WhatsApp channel, save contact, call and directions.',
    robots: { index: false },
  };
}

export default function MindworkCard({ person }: { person: MindworkPerson }) {
  const wa = person.phone.replace(/\D/g, '');
  return (
    <div className={s.page}>
      <main className={s.card}>
        <header className={s.hero}>
          <h1>
            <span className={s.name}>MINDWORK</span> <span className={s.name2}>TECHNOLOGIES</span>
          </h1>
          <p className={s.role}>{person.role.toUpperCase()}</p>
          <p className={s.owner}>{person.name.toUpperCase()}</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={s.laptop} src="/b11/products.webp" alt="Laptop, laptop battery and AC adapter" width={1000} height={729} />
        </header>

        <div className={s.content}>
          <p className={s.sub}>Laptops, Battery &amp; Adapters</p>
          <ul className={s.extras}>
            <li>
              <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 8V3h6v5M5 8h10v5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM10 15v2a4 4 0 0 0 8 0v-3" />
              </svg>
              Cables
            </li>
            <li>
              <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.5 20 5.5v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10v-6zM8.5 12l2.5 2.5 4.5-5" />
              </svg>
              Antivirus
            </li>
          </ul>

          <a className={`${s.action} ${s.save}`} href={person.vcfPath} type="text/vcard">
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

          <a className={`${s.action} ${s.channel}`} href={MINDWORK.channel} target="_blank" rel="noopener noreferrer">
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
          <p className={s.notice}>Get new arrivals and offers straight on WhatsApp.</p>

          <div className={s.address}>
            <svg className={`${s.ico} ${s.pin}`} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <section>
              <h2>Visit Us</h2>
              <p>{MINDWORK.address}</p>
              <a className={s.directions} href={MINDWORK.maps} target="_blank" rel="noopener noreferrer">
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

          <a className={`${s.action} ${s.call}`} href={`tel:${person.phone}`}>
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" />
            </svg>
            <span className={s.sep} />
            Call {person.name}
          </a>

          <div className={s.footer}>Tap · Scan · Connect</div>
        </div>
      </main>
    </div>
  );
}
