import type { Metadata, Viewport } from 'next';
import { Baloo_2 } from 'next/font/google';
import { AGENCY, STOPS, whatsapp } from './agency';
import BusScene from './BusScene';
import s from './travel.module.css';

/*
 * /travel-agency: Hiralal Jain, Shree Ganesh Travels (buses). Opened by scanning the QR on his business card.
 * Details live in ./agency.ts
 */

const baloo = Baloo_2({ subsets: ['devanagari', 'latin'], weight: ['600', '800'], display: 'swap', variable: '--font-hindi' });

export const metadata: Metadata = {
  title: { absolute: 'Shree Ganesh Travels, Mumbai | Hiralal Jain' },
  description:
    'Daily A/C sleeper bus with bathroom from Mumbai to Bhinmal, Jalore, Balotra, Raniwara and more. Call or WhatsApp Hiralal Jain to book.',
  robots: { index: false },
};
export const viewport: Viewport = { themeColor: '#0b1530', colorScheme: 'light' };

function WhatsAppIcon() {
  return (
    <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20l1.2-4.5a8.5 8.5 0 1 1 16.3-4Z" />
      <path d="M8 7.5c-.8 0-1 1-.8 2 .6 3 3.4 5.6 6.4 6.2 1 .2 2-.3 2-1l-2.1-1.4-1 1c-1.6-.6-2.8-1.8-3.4-3.4l1-1-1.3-2.4Z" />
    </svg>
  );
}

export default function Page() {
  return (
    <div className={`${s.page} ${baloo.variable}`}>
      <main className={s.card}>
        <header className={s.hero}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={s.ganesh} src="/travel-agency/ganesh.webp" alt="Shree Ganesh" width={420} height={420} />
          <h1>
            <span className={s.hindi} lang="hi">
              श्री गणेश <span>ट्रावैल्स</span>
            </span>
            <span className={s.english}>Shree Ganesh Travels, Mumbai</span>
          </h1>
          <p className={s.sister}>
            <span lang="hi">आंजणा ट्रावैल्स</span> · Anjana Travels
          </p>
          <BusScene />
        </header>

        <div className={s.content}>
          <p className={s.owner}>{AGENCY.owner}</p>
          <p className={s.number}>93207 51999</p>

          <div className={s.pair}>
            <a className={`${s.action} ${s.call}`} href={`tel:${AGENCY.phone}`}>
              <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" />
              </svg>
              Call
            </a>
            <a
              className={`${s.action} ${s.wa}`}
              href={whatsapp('Namaste, I want to book a bus ticket.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              WhatsApp
            </a>
          </div>
          <a className={`${s.action} ${s.save}`} href="/travel-agency/hiralal.vcf" type="text/vcard">
            <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10" cy="8" r="4" />
              <path d="M3 20v-1a7 7 0 0 1 11-5.7M18 14v7M14.5 17.5h7" />
            </svg>
            Save Contact
          </a>

          <ul className={s.features}>
            <li>
              <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="3" />
                <path d="M3 10h18M8 3v4M16 3v4M8.5 15.5l2.5 2.5 4.5-4.5" />
              </svg>
              <b lang="hi">डेली सर्विस</b>
              Daily service
            </li>
            <li>
              <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 5v14M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-7v6" />
                <circle cx="7" cy="12" r="2" />
              </svg>
              <b>A/C Sleeper</b>
              Coach
            </li>
            <li>
              <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 11V4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v7M4 11h16a7 7 0 0 1-5.5 6.5L15.5 21H8l.5-4.2A7 7 0 0 1 5 11" />
              </svg>
              <b>Bathroom</b>
              On the bus
            </li>
          </ul>

          <section aria-labelledby="stops">
            <h2 id="stops">Where our bus stops</h2>
            <p className={s.hint}>Tap your stop to ask for a seat on WhatsApp.</p>
            <div className={s.from}>
              <span className={s.fromDot} />
              <span>
                <small>From</small>
                <b lang="hi">मुम्बई</b> Mumbai
              </span>
            </div>
            <ul className={s.stops}>
              {STOPS.map(([hi, en]) => (
                <li key={en}>
                  <a
                    href={whatsapp(`Namaste, I want to book a bus ticket from Mumbai to ${en} (${hi}).`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg className={s.pin} viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 22s8-6.2 8-12.2A8 8 0 0 0 4 9.8C4 15.8 12 22 12 22Z" />
                      <circle cx="12" cy="9.8" r="3" />
                    </svg>
                    <span>
                      <b lang="hi">{hi}</b>
                      {en}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="shop" className={s.shop}>
            <svg className={s.map} viewBox="0 0 420 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect width="420" height="150" fill="#e6ebf6" />
              <g stroke="#fff" strokeLinecap="round">
                <path d="M172-10 148 160" strokeWidth="20" />
                <path d="M160 68 440 158M168 6 440 92M152 128 300 180" strokeWidth="13" />
                <path d="M-10 40 160 68M-10 128 152 128" strokeWidth="8" />
              </g>
              <text x="0" y="0" transform="translate(146 146) rotate(-82)" className={s.road}>
                Shuklaji Street
              </text>
              <text x="0" y="0" transform="translate(236 97) rotate(17.8)" className={s.road}>
                7th Lane
              </text>
              <path d="M161 70s-20-19-20-34a20 20 0 0 1 40 0c0 15-20 34-20 34Z" fill="#d81414" />
              <circle cx="161" cy="36" r="8" fill="#fff" />
            </svg>
            <div className={s.shopText}>
              <h2 id="shop">Visit our shop</h2>
              <p>{AGENCY.address}</p>
              <a className={`${s.action} ${s.directions}`} href={AGENCY.maps} target="_blank" rel="noopener noreferrer">
                <svg className={s.ico} viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21 3 10 14M21 3l-7 18-4-7-7-4Z" />
                </svg>
                Get Directions
              </a>
            </div>
          </section>

          <p className={s.footer} lang="hi">
            शुभ यात्रा
          </p>
        </div>
      </main>
    </div>
  );
}
