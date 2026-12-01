'use client';

import { useEffect, useRef, useState } from 'react';
import { Phone, ScreenGrowth, ScreenReview, ScreenTap } from './PhoneScreens';

const STEPS = [
  {
    title: 'Customer taps or scans',
    body: 'At the table or the counter, your guest holds their phone near the Taplinq card, or scans the QR code on it. No app needed.',
    Screen: ScreenTap,
  },
  {
    title: 'Your review page opens',
    body: 'They land straight on your Google review box, with the stars ready to tap. No searching for your cafe on Maps.',
    Screen: ScreenReview,
  },
  {
    title: 'You get more reviews',
    body: 'Happy guests leave a review in seconds while the visit is still fresh. More reviews help you show up higher when people search nearby.',
    Screen: ScreenGrowth,
  },
];

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="how" className="section how">
      <div className="container how__grid">
        <div className="how__left">
          <p className="eyebrow">How it works</p>
          <h2 className="h2">
            From table to <span className="grad">five stars</span> in three steps
          </h2>
          <ol className="how__steps">
            {STEPS.map(({ title, body, Screen }, i) => (
              <li
                key={title}
                data-i={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                className={`how__step ${active === i ? 'is-active' : ''}`}
              >
                <span className="how__num">{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
                {/* On phones each step shows its own screen inline */}
                <div className="how__inline">
                  <Phone>
                    <Screen />
                  </Phone>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="how__right" aria-hidden="true">
          <div className="how__sticky">
            <div className="how__glow" />
            <Phone className="phone--lg">
              {STEPS.map(({ title, Screen }, i) => (
                <div key={title} className={`how__screen ${active === i ? 'is-active' : ''}`}>
                  <Screen />
                </div>
              ))}
            </Phone>
            <div className="how__dots">
              {STEPS.map((s, i) => (
                <span key={s.title} className={active === i ? 'is-active' : ''} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
