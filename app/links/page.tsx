import type { Metadata } from 'next';
import { Aurora } from '@/components/Aurora';
import { ArrowRight, WhatsAppIcon } from '@/components/Icons';
import { Logo } from '@/components/Logo';
import s from './links.module.css';
import { MatteCardArt, MetalCardArt, ReviewStandArt, SocialCardArt } from './ServiceArt';

/*
 * /links: Taplinq's "link in bio" page (Linktree-style).
 * Edit the WhatsApp number and services here; nothing else on the site depends on this file.
 */

const WHATSAPP_NUMBER = '918850883465'; // digits only, with country code
const WHATSAPP_DISPLAY = '+91 88508 83465';

const wa = (message: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const SERVICES = [
  {
    title: 'Google Review Cards',
    tag: 'NFC + QR',
    body: 'Customers tap or scan and land straight on your Google review page. More reviews, zero friction.',
    Art: ReviewStandArt,
  },
  {
    title: 'Social Media Cards',
    tag: 'NFC + QR',
    body: 'One tap opens your Instagram or any social page, so guests follow you before they leave.',
    Art: SocialCardArt,
  },
  {
    title: 'Metal Steel NFC Card',
    tag: 'Premium',
    body: 'A heavy, engraved steel business card. Tap it on any phone to share your details instantly.',
    Art: MetalCardArt,
  },
  {
    title: 'PVC Black Matte NFC Card',
    tag: 'Classic',
    body: 'A sleek matte-black smart business card with your logo. Light, durable and tap-ready.',
    Art: MatteCardArt,
  },
];

export const metadata: Metadata = {
  title: 'Links',
  description: 'Taplinq: website, WhatsApp and our NFC card range. Google review cards, social media cards, metal and PVC NFC business cards.',
};

export default function LinksPage() {
  return (
    <div className={s.page}>
      <div className={s.backdrop}>
        <Aurora />
      </div>

      <main className={s.wrap}>
        {/* ---------- Profile ---------- */}
        <header className={s.profile}>
          <div className={s.badge}>
            <span className={s.badgeRing} />
            <Logo height={30} animated />
          </div>
          <h1 className={s.title}>
            Tap. Connect. <span className={s.accent}>Grow.</span>
          </h1>
          <p className={s.sub}>Smart NFC + QR cards for businesses in Mumbai</p>
        </header>

        {/* ---------- Main links ---------- */}
        <nav className={s.links} aria-label="Taplinq links">
          <a className={`${s.link} ${s.linkPrimary}`} href="/links/taplinq.vcf" type="text/vcard">
            <span className={s.linkIcon}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="3" width="20" height="18" rx="3" />
                <circle cx="12" cy="9" r="2.5" />
                <path d="M7 17v-1a5 5 0 0 1 10 0v1" />
              </svg>
            </span>
            <span className={s.linkText}>
              <strong>Save our contact</strong>
              <small>Add Taplinq to your phone</small>
            </span>
            <svg className={s.linkArrow} viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
            </svg>
          </a>
          <p className={s.hint}>Open the contact file, then tap Create New Contact or Add to Contacts.</p>

          <a
            className={`${s.link} ${s.linkWhatsapp}`}
            href={wa("Hi Taplinq! I'd like to know more about your NFC cards.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className={s.linkIcon}>
              <WhatsAppIcon size={20} />
            </span>
            <span className={s.linkText}>
              <strong>Chat on WhatsApp</strong>
              <small>{WHATSAPP_DISPLAY}</small>
            </span>
            <ArrowRight size={16} className={s.linkArrow} />
          </a>

          <a className={s.link} href={`tel:+${WHATSAPP_NUMBER}`}>
            <span className={s.linkIcon}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" />
              </svg>
            </span>
            <span className={s.linkText}>
              <strong>Call us</strong>
              <small>{WHATSAPP_DISPLAY}</small>
            </span>
            <ArrowRight size={16} className={s.linkArrow} />
          </a>

          <a className={s.link} href="/">
            <span className={s.linkIcon}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3Z" />
              </svg>
            </span>
            <span className={s.linkText}>
              <strong>Visit our website</strong>
              <small>See how Taplinq works</small>
            </span>
            <ArrowRight size={16} className={s.linkArrow} />
          </a>
        </nav>

        {/* ---------- Services ---------- */}
        <section className={s.services} aria-labelledby="services-title">
          <h2 id="services-title" className={s.h2}>
            Our <span className={s.accent}>cards</span>
          </h2>
          <ul className={s.grid}>
            {SERVICES.map(({ title, tag, body, Art }, i) => (
              <li key={title}>
                <a
                  className={s.service}
                  href={wa(`Hi Taplinq! I'm interested in your ${title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ '--i': i } as React.CSSProperties}
                >
                  <div className={s.serviceArt}>
                    <Art />
                  </div>
                  <div className={s.serviceBody}>
                    <div className={s.serviceHead}>
                      <span className={s.serviceNum}>0{i + 1}</span>
                      <span className={s.serviceTag}>{tag}</span>
                    </div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                    <span className={s.serviceCta}>
                      <WhatsAppIcon size={14} /> Enquire on WhatsApp
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <footer className={s.footer}>
          <Logo height={16} />
          <span>© {new Date().getFullYear()} Taplinq · Mumbai</span>
        </footer>
      </main>
    </div>
  );
}
