'use client';

import { useEffect, useState } from 'react';
import { Logo } from './Logo';

const QA = [
  {
    q: 'Does my customer need to download an app?',
    a: 'No. Tapping uses the NFC reader already built into the phone, and scanning uses the normal camera. The review page opens in their browser.',
  },
  {
    q: "What if a customer's phone doesn't support tap?",
    a: 'Every Taplinq card also has a QR code. Any phone with a camera can scan it and land on the same review page.',
  },
  {
    q: 'Which phones can tap the card?',
    a: 'iPhone XS and newer read the card automatically. Most Android phones can too, as long as NFC is switched on in settings.',
  },
  {
    q: 'Can you change where my card points later?',
    a: "Yes. Each card links through Taplinq, so if your Google link changes we update it on our side. The card in your cafe stays exactly the same.",
  },
  {
    q: 'Is asking for reviews allowed by Google?',
    a: "Yes, asking happy customers for a review is fine. Just don't offer discounts or freebies in exchange for reviews. Google's policies don't allow that.",
  },
  {
    q: 'How do I order cards?',
    a: "Message us on WhatsApp with your cafe or restaurant name and how many cards you need. We'll link them to your Google review page and deliver in Mumbai.",
  },
];

export function Faq() {
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState(QA[0].a);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    const full = QA[i].a;
    if (reduced) {
      setTyped(full);
      return;
    }
    setTyped('');
    let n = 0;
    const id = window.setInterval(() => {
      n += 2;
      setTyped(full.slice(0, n));
      if (n >= full.length) window.clearInterval(id);
    }, 16);
    return () => window.clearInterval(id);
  }, [i, reduced]);

  return (
    <section id="faq" className="section faq">
      <div className="container faq__grid">
        <div>
          <p className="eyebrow">Questions</p>
          <h2 className="h2">
            Ask before you <span className="accent">order</span>
          </h2>
          <p className="lead">Pick a question. These are the things cafe owners ask us most.</p>
          <ul className="faq__list" role="tablist" aria-label="Frequently asked questions">
            {QA.map((item, idx) => (
              <li key={item.q}>
                <button
                  role="tab"
                  aria-selected={i === idx}
                  aria-controls="faq-answer"
                  className={`faq__q ${i === idx ? 'is-active' : ''}`}
                  onClick={() => setI(idx)}
                >
                  {item.q}
                  <span aria-hidden="true">↳</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="chat glass" id="faq-answer" role="tabpanel" aria-live="polite">
          <div className="chat__bar">
            <span className="chat__dots">
              <i />
              <i />
              <i />
            </span>
            <span>Taplinq help</span>
          </div>
          <div className="chat__body">
            <div className="chat__q">{QA[i].q}</div>
            <div className="chat__a">
              <div className="chat__who">
                <Logo height={14} />
              </div>
              <p>
                {typed}
                {typed.length < QA[i].a.length && <span className="caret" />}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
