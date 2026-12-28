'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import s from './menu.module.css';
import { MENU } from './menu-data';
import { PIZZA } from '../pizza';

const SPLASH_MS = 2800;

export default function MenuClient() {
  const [splash, setSplash] = useState(true);
  const [gone, setGone] = useState(false);
  const [open, setOpen] = useState<string | null>(MENU[0].id);
  const bars = useRef<Record<string, HTMLButtonElement | null>>({});

  // Chef photo stays 2.8 s, then fades into the menu. Tap anywhere on it to skip.
  useEffect(() => {
    const t = setTimeout(() => setSplash(false), SPLASH_MS);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (splash) return;
    const t = setTimeout(() => setGone(true), 700);
    return () => clearTimeout(t);
  }, [splash]);

  function toggle(id: string) {
    const next = open === id ? null : id;
    setOpen(next);
    if (next) {
      // let the previous section start closing, then bring the opened bar to the top
      setTimeout(() => bars.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
    }
  }

  return (
    <div className={s.page}>
      {!gone && (
        <button
          type="button"
          className={`${s.splash} ${splash ? '' : s.splashOut}`}
          onClick={() => setSplash(false)}
          aria-label="Skip intro and open the menu"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={s.chef} src="/pizza-studio-sobo/chef.webp" alt="The chef at work in the wood-fired kitchen" width={900} height={1200} />
          <span className={s.shade} />
          <span className={s.splashText}>
            <span className={s.splashKicker}>PIZZA STUDIO SOBO</span>
            <span className={s.splashLine}>Made by hand. Baked in wood fire.</span>
            <span className={s.skip}>Tap to skip</span>
          </span>
        </button>
      )}

      <main className={s.wrap}>
        <header className={s.head}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={s.logo} src="/pizza-studio-sobo/logo.webp" alt="Pizza Studio SOBO by Haq_se_chef" width={950} height={950} />
          <svg className={s.wave} viewBox="0 0 460 40" preserveAspectRatio="none" aria-hidden="true">
            <path fill="#0b2a5b" d="M0 20C150-30 285 60 460 18V40H0Z" />
          </svg>
        </header>

        <div className={s.body}>
          <p className={s.eyebrow}>OUR MENU</p>
          <h1 className={s.title}>Pick a section, tap to open</h1>
          <p className={s.sub}>All prices in ₹.</p>

          <div className={s.list}>
            {MENU.map((sec, i) => {
              const isOpen = open === sec.id;
              return (
                <section key={sec.id} className={`${s.item} ${isOpen ? s.itemOpen : ''}`}>
                  <h2 className={s.h}>
                    <button
                      type="button"
                      ref={(el) => {
                        bars.current[sec.id] = el;
                      }}
                      className={s.bar}
                      aria-expanded={isOpen}
                      aria-controls={`panel-${sec.id}`}
                      id={`bar-${sec.id}`}
                      onClick={() => toggle(sec.id)}
                    >
                      <span className={s.num}>{String(i + 1).padStart(2, '0')}</span>
                      <span className={s.barTitle}>{sec.title}</span>
                      <span className={s.count}>{sec.items.length}</span>
                      <svg className={s.chev} viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                  </h2>

                  <div
                    id={`panel-${sec.id}`}
                    role="region"
                    aria-labelledby={`bar-${sec.id}`}
                    className={s.panel}
                    inert={!isOpen}
                  >
                    <div className={s.panelInner}>
                      <div className={s.dishes}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          className={s.photo}
                          src={`/pizza-studio-sobo/menu/${sec.id}.webp`}
                          alt={`${sec.title} at Pizza Studio SOBO`}
                          width={720}
                          height={360}
                          loading="lazy"
                        />
                        {sec.intro && <p className={s.intro}>{sec.intro}</p>}
                        {sec.items.map((d) => (
                          <article key={d.name} className={s.dish}>
                            <div className={s.dishTop}>
                              <h3 className={s.dishName}>{d.name}</h3>
                              {d.price != null && <span className={s.price}>₹{d.price}</span>}
                            </div>
                            {d.desc && <p className={s.desc}>{d.desc}</p>}
                          </article>
                        ))}
                        {sec.footnote && <p className={s.foot}>{sec.footnote}</p>}
                      </div>
                    </div>
                  </div>
                </section>
              );
            })}
          </div>

          <div className={s.links}>
            <Link className={s.back} href="/pizza-studio-sobo">
              ← Back to Pizza Studio
            </Link>
            <a className={s.pdf} href={PIZZA.menuPdf} target="_blank" rel="noopener">
              Download PDF menu
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
