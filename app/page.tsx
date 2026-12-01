import { Aurora } from '@/components/Aurora';
import { Effects } from '@/components/Effects';
import { Faq } from '@/components/Faq';
import { HowItWorks } from '@/components/HowItWorks';
import { ArrowDown, NfcIcon, QrIcon, RefreshIcon, ShieldIcon, TargetIcon, WhatsAppIcon } from '@/components/Icons';
import { Logo } from '@/components/Logo';
import { Nav } from '@/components/Nav';
import { Phone, ScreenReview } from '@/components/PhoneScreens';
import { TapCard } from '@/components/TapCard';
import { SITE, whatsappLink } from '@/lib/site';

const WHY = [
  {
    Icon: NfcIcon,
    title: 'Tap with NFC',
    body: 'A tiny chip inside the card. Modern iPhones and most Android phones open your review page the moment they touch it.',
  },
  {
    Icon: QrIcon,
    title: 'Scan the QR',
    body: 'Every card also carries a QR code, so guests with older phones or NFC switched off still get there with the camera.',
  },
  {
    Icon: TargetIcon,
    title: 'Straight to the review box',
    body: 'No searching Maps, no picking the wrong branch. Guests land exactly where they can tap five stars.',
  },
  {
    Icon: RefreshIcon,
    title: 'Updatable link',
    body: 'Your card points to a permanent Taplinq link. If your Google link ever changes, we update it and the card keeps working.',
  },
  {
    Icon: ShieldIcon,
    title: 'No app, no login',
    body: 'Nothing for your customers to install and nothing for your staff to manage. Place the card and you are done.',
  },
];

const SPOTS = [
  { label: 'Tables', x: 14, y: 22 },
  { label: 'Billing counter', x: 86, y: 20 },
  { label: 'Menu & bill folder', x: 9, y: 74 },
  { label: 'Takeaway counter', x: 91, y: 76 },
  { label: 'Entrance', x: 50, y: 96 },
];

export default function Home() {
  const wa = whatsappLink();
  return (
    <>
      <Effects />
      <Nav />
      <main>
        {/* ---------- HERO ---------- */}
        <section className="hero">
          <Aurora />
          <div className="container hero__inner">
            <h1 className="h1" data-reveal>
              Get more Google reviews
              <br />
              with <span className="grad">one tap.</span>
            </h1>
            <p className="hero__sub" data-reveal>
              Your customers tap their phone on a Taplinq card, or scan its QR code, and your Google review page opens
              instantly. No app. No searching. Just more reviews.
            </p>
            <div className="hero__ctas" data-reveal>
              <a className="btn btn--light btn--lg" href={wa} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> Get cards on WhatsApp
              </a>
              <a className="btn btn--ghost btn--lg" href="#how">
                See how it works
              </a>
            </div>
          </div>
          <a className="scroll-hint" href="#showcase" aria-label="Scroll down">
            Scroll <ArrowDown /> to tap
          </a>
        </section>

        {/* ---------- SHOWCASE ---------- */}
        <section id="showcase" className="showcase">
          <div className="showcase__word" aria-hidden="true">
            Taplinq
          </div>
          <div className="showcase__stage" data-reveal>
            <div className="showcase__card">
              <TapCard />
            </div>
            <div className="showcase__phone">
              <Phone>
                <ScreenReview />
              </Phone>
            </div>
            <div className="showcase__beam" aria-hidden="true" />
          </div>
          <p className="showcase__caption container" data-reveal>
            One small card on the table. One tap from a happy guest. One more five-star review for you.
          </p>
        </section>

        {/* ---------- HOW IT WORKS ---------- */}
        <HowItWorks />

        {/* ---------- WHY NFC + QR ---------- */}
        <section id="why" className="section why">
          <div className="container">
            <div className="section__head" data-reveal>
              <div>
                <p className="eyebrow">Why NFC + QR</p>
                <h2 className="h2">
                  Two ways in.
                  <br />
                  <span className="muted">Zero ways to get </span>
                  <span className="accent accent--soft">lost.</span>
                </h2>
              </div>
              <p className="lead">
                Asking for a review is easy. Getting a customer to actually find your page is the hard part. Taplinq removes
                every step in between.
              </p>
            </div>
            <div className="why__grid">
              {WHY.map(({ Icon, title, body }, i) => (
                <article key={title} className="why__card glass" data-reveal style={{ '--i': i } as React.CSSProperties}>
                  <span className="why__icon">
                    <Icon />
                  </span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- WHERE IT GOES ---------- */}
        <section className="section spots">
          <div className="container">
            <div className="spots__head" data-reveal>
              <h2 className="h2">
                Put it where guests <span className="accent">pause</span>
              </h2>
              <p className="lead">
                The best moment to ask is right after a great meal. Place cards where people sit, pay or wait.
              </p>
            </div>
            <div className="hub" data-reveal>
              <svg className="hub__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                {SPOTS.map((s) => (
                  <path key={s.label} d={`M50 50 C ${(50 + s.x) / 2} 50, ${(50 + s.x) / 2} ${s.y}, ${s.x} ${s.y}`} />
                ))}
              </svg>
              <div className="hub__core">
                <div className="hub__ring" />
                <div className="hub__icon">
                  <Logo height={26} />
                </div>
              </div>
              {SPOTS.map((s) => (
                <div key={s.label} className="hub__node" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
                  <span className="hub__dot" />
                  {s.label}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- NUMBERS ---------- */}
        <section className="section stats">
          <div className="container stats__grid">
            <div className="stat" data-reveal>
              <p className="stat__num">
                <span data-count="1">1</span>
              </p>
              <p className="stat__label">tap to open your review page</p>
            </div>
            <div className="stat" data-reveal>
              <p className="stat__num">
                <span data-count="0">0</span>
              </p>
              <p className="stat__label">apps your customers need to install</p>
            </div>
            <div className="stat" data-reveal>
              <p className="stat__num">
                <span data-count="2">2</span>
              </p>
              <p className="stat__label">ways in: NFC tap or QR scan</p>
            </div>
            <div className="stat" data-reveal>
              <p className="stat__num">∞</p>
              <p className="stat__label">taps per card. No battery, no charging</p>
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <Faq />

        {/* ---------- CTA ---------- */}
        <section id="contact" className="cta">
          <Aurora className="aurora--cta" flip />
          <div className="container cta__inner" data-reveal>
            <Logo height={44} animated />
            <h2 className="h2 cta__title">
              Your next five-star review
              <br />
              is <span className="grad">one tap away.</span>
            </h2>
            <p className="lead">
              Tell us your cafe or restaurant name and how many cards you need. We&apos;ll set them up with your Google
              review link and deliver in {SITE.city}.
            </p>
            <a className="btn btn--light btn--lg" href={wa} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> Chat with us on WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <Logo height={20} />
          <p>
            © {new Date().getFullYear()} Taplinq · Made in {SITE.city}
          </p>
          <a href={wa} target="_blank" rel="noopener noreferrer">
            WhatsApp us
          </a>
        </div>
      </footer>
    </>
  );
}
