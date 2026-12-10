'use client';

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import s from './menu.module.css';
import { ALL_ITEMS, MENU, type MenuItem } from './menu-data';

/*
 * Crave Crumbs menu. UI ideas:
 *  - Stacked colour bars that open into a swipeable card row (like the Burma menu reference)
 *  - Header that collapses into a slim bar on scroll
 *  - Floating pill tab bar that shrinks while scrolling down, with a sliding highlight and animated icons
 *  - Search that grows out of the tab bar at the bottom
 *  - "My plate" push-over drawer (the page tilts back while it is open)
 */

type Plate = Record<string, number>;
const PLATE_KEY = 'cc-plate-v1';
const rupee = (n: number) => `₹${n}`;

export function CraveMenu({ fontClass }: { fontClass: string }) {
  const [open, setOpen] = useState<string>(MENU[0].id);
  const [active, setActive] = useState<string>(MENU[0].id);
  const [plate, setPlate] = useState<Plate>({});
  const [drawer, setDrawer] = useState(false);
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState('');
  const [collapsed, setCollapsed] = useState(false);
  const [shrunk, setShrunk] = useState(false);
  const [bump, setBump] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [instant, setInstant] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const searchRef = useRef<HTMLInputElement>(null);

  // Sections open/close above the reader; stop the browser "anchoring" the scroll and fighting our jumps
  useEffect(() => {
    const html = document.documentElement;
    html.style.overflowAnchor = 'none';
    return () => {
      html.style.overflowAnchor = '';
    };
  }, []);

  // Plate survives a refresh
  useEffect(() => {
    try {
      const saved = localStorage.getItem(PLATE_KEY);
      if (saved) setPlate(JSON.parse(saved));
    } catch {}
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(PLATE_KEY, JSON.stringify(plate));
    } catch {}
  }, [plate]);

  // Collapse the header once the hero has scrolled away
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setCollapsed(!e.isIntersecting), { rootMargin: '-72px 0px 0px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Shrink the tab bar while scrolling down, grow it back on scroll up
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setShrunk(y > last && y > 120);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the category currently on screen
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    for (const c of MENU) {
      const el = sectionRefs.current[c.id];
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  // Lock page scroll while the drawer is open; Escape closes overlays
  useEffect(() => {
    document.documentElement.style.overflow = drawer ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [drawer]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setDrawer(false);
      setSearching(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (searching) searchRef.current?.focus();
    else setQuery('');
  }, [searching]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 1600);
    return () => clearTimeout(t);
  }, [toast]);

  const add = useCallback((item: MenuItem) => {
    setPlate((p) => ({ ...p, [item.id]: (p[item.id] ?? 0) + 1 }));
    setBump((b) => b + 1);
    setToast(`${item.name} added`);
    navigator.vibrate?.(12);
  }, []);
  const remove = useCallback((id: string) => {
    setPlate((p) => {
      const n = (p[id] ?? 0) - 1;
      const next = { ...p };
      if (n <= 0) delete next[id];
      else next[id] = n;
      return next;
    });
  }, []);

  const plateLines = useMemo(
    () => ALL_ITEMS.filter((i) => plate[i.id]).map((i) => ({ ...i, qty: plate[i.id] })),
    [plate],
  );
  const count = plateLines.reduce((a, l) => a + l.qty, 0);
  const total = plateLines.reduce((a, l) => a + l.qty * l.price, 0);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return ALL_ITEMS.filter((i) => `${i.name} ${i.desc}`.toLowerCase().includes(q));
  }, [query]);

  const goTo = (id: string, itemId?: string) => {
    setSearching(false);
    // Open/close instantly so nothing shifts while we scroll to the section
    setInstant(true);
    setOpen(id);
    setActive(id);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const el = sectionRefs.current[id];
        if (el) window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - 62, behavior: 'smooth' });
        setInstant(false);
      }),
    );
    if (itemId) {
      // Swipe the card row to the dish that was searched for
      setTimeout(() => {
        const card = document.querySelector<HTMLElement>(`[data-item="${itemId}"]`);
        const row = card?.parentElement;
        if (card && row) row.scrollTo({ left: card.offsetLeft - row.offsetLeft - 20, behavior: 'smooth' });
      }, 450);
    }
  };

  return (
    <div className={`${s.shell} ${fontClass}`}>
      <div className={`${s.page} ${drawer ? s.pushed : ''}`}>
        {/* Slim header that appears once the hero scrolls away */}
        <header className={`${s.topbar} ${collapsed ? s.topbarOn : ''}`} aria-hidden={!collapsed}>
          <img src="/menu/logo.webp" alt="" className={s.topLogo} />
          <span className={s.topName}>Crave Crumbs</span>
          <button className={s.topPlate} onClick={() => setDrawer(true)} tabIndex={collapsed ? 0 : -1}>
            <PlateIcon />
            <span>{count ? `${count} · ${rupee(total)}` : 'My plate'}</span>
          </button>
        </header>

        {/* Hero */}
        <section ref={heroRef} className={s.hero}>
          <svg className={s.drip} viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden>
            <path d="M0 0h400v18c-14 0-14 30-28 30s-12-22-26-22-10 34-26 34-14-28-28-28-12 14-26 14-14-20-28-20-12 36-28 36-12-30-26-30-14 18-28 18-12-26-26-26-14 22-28 22-12-14-26-14-14 30-28 30S28 18 14 18 0 26 0 26z" />
          </svg>
          <img src="/menu/fry-cut.webp" alt="" className={`${s.fry} ${s.fry1}`} />
          <img src="/menu/fry-cut.webp" alt="" className={`${s.fry} ${s.fry2}`} />
          <img src="/menu/fry-cut.webp" alt="" className={`${s.fry} ${s.fry3}`} />
          <div className={s.logoWrap}>
            <img src="/menu/logo.webp" alt="Crave Crumbs" className={s.logo} width={600} height={600} />
          </div>
          <p className={s.tagline}>Crunch More… Crave More…</p>
          <p className={s.ourMenu}>OUR MENU</p>
        </section>

        {/* Category bars */}
        <main className={`${s.cats} ${instant ? s.instant : ''}`}>
          {MENU.map((cat, ci) => {
            const isOpen = open === cat.id;
            return (
              <section
                key={cat.id}
                id={cat.id}
                ref={(el) => {
                  sectionRefs.current[cat.id] = el;
                }}
                className={`${s.cat} ${s['cat_' + cat.id]}`}
                style={{ zIndex: MENU.length - ci }}
              >
                <button
                  className={s.catBar}
                  onClick={() => setOpen(isOpen ? '' : cat.id)}
                  aria-expanded={isOpen}
                  aria-controls={`${cat.id}-body`}
                >
                  <span className={s.catCount}>{cat.items.length} items</span>
                  <span className={s.catName}>{cat.title}</span>
                  <Chevron open={isOpen} />
                </button>
                <div id={`${cat.id}-body`} className={`${s.catBody} ${isOpen ? s.catBodyOpen : ''}`}>
                  <div className={s.catInner}>
                    <p className={s.catHead}>
                      <b>{cat.kicker}</b> | <span>{cat.short.toLowerCase()}</span>
                    </p>
                    <p className={s.catBlurb}>{cat.blurb}</p>
                    <Carousel items={cat.items} plate={plate} onAdd={add} onRemove={remove} visible={isOpen} />
                  </div>
                </div>
              </section>
            );
          })}
        </main>

        <footer className={s.footer}>
          <p className={s.footNote}>Prices in ₹. Photos are for reference.</p>
          <a href="/" className={s.powered}>
            Powered by <b>Taplinq</b>
          </a>
        </footer>
      </div>

      {/* Search results float above the bar */}
      {searching && query.trim() && (
        <div className={s.results} role="listbox" aria-label="Search results">
          {results.length === 0 && <p className={s.noResults}>Nothing matches “{query}”.</p>}
          {results.map((i) => (
            <div key={i.id} className={s.resultRow}>
              <button className={s.resultMain} onClick={() => goTo(i.cat, i.id)}>
                <img src={i.img} alt="" />
                <span>
                  <b>{i.name}</b>
                  <small>{MENU.find((c) => c.id === i.cat)?.title}</small>
                </span>
              </button>
              <span className={s.resultPrice}>{rupee(i.price)}</span>
              <button className={s.resultAdd} onClick={() => add(i)} aria-label={`Add ${i.name}`}>
                +
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Floating pill tab bar */}
      <TabBar
        active={active}
        shrunk={shrunk && !searching}
        searching={searching}
        query={query}
        setQuery={setQuery}
        searchRef={searchRef}
        onCat={goTo}
        onSearch={() => setSearching(true)}
        onCloseSearch={() => setSearching(false)}
        onPlate={() => setDrawer(true)}
        count={count}
        bump={bump}
      />

      {toast && (
        <div className={s.toast} role="status">
          {toast}
        </div>
      )}

      {/* Push-over plate drawer */}
      <div className={`${s.backdrop} ${drawer ? s.backdropOn : ''}`} onClick={() => setDrawer(false)} aria-hidden />
      <aside className={`${s.drawer} ${drawer ? s.drawerOn : ''}`} aria-label="My plate" aria-hidden={!drawer}>
        <div className={s.grabber} />
        <div className={s.drawerHead}>
          <h2>My plate</h2>
          <button className={s.drawerClose} onClick={() => setDrawer(false)} tabIndex={drawer ? 0 : -1}>
            Done
          </button>
        </div>
        {plateLines.length === 0 ? (
          <div className={s.empty}>
            <img src="/menu/logo.webp" alt="" />
            <p>Your plate is empty.</p>
            <small>Tap + on anything that looks good.</small>
          </div>
        ) : (
          <>
            <ul className={s.lines}>
              {plateLines.map((l) => (
                <li key={l.id}>
                  <img src={l.img} alt="" />
                  <div>
                    <b>{l.name}</b>
                    <small>
                      {rupee(l.price)} × {l.qty}
                    </small>
                  </div>
                  <Stepper qty={l.qty} onAdd={() => add(l)} onRemove={() => remove(l.id)} name={l.name} tab={drawer} />
                </li>
              ))}
            </ul>
            <div className={s.totalRow}>
              <span>Total</span>
              <b>{rupee(total)}</b>
            </div>
            <p className={s.showStaff}>Show this screen at the counter to order.</p>
            <button className={s.clear} onClick={() => setPlate({})} tabIndex={drawer ? 0 : -1}>
              Clear plate
            </button>
          </>
        )}
      </aside>
    </div>
  );
}

/* ---------- Swipeable card row ---------- */

function Carousel({
  items,
  plate,
  onAdd,
  onRemove,
  visible,
}: {
  items: MenuItem[];
  plate: Plate;
  onAdd: (i: MenuItem) => void;
  onRemove: (id: string) => void;
  visible: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);

  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    if (!card) return;
    const step = card.offsetWidth + 14;
    setIdx(Math.min(items.length - 1, Math.round(el.scrollLeft / step)));
  };
  const jump = (i: number) => {
    const el = ref.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft - 20, behavior: 'smooth' });
  };

  return (
    <>
      <div className={s.row} ref={ref} onScroll={onScroll}>
        {items.map((item, i) => {
          const qty = plate[item.id] ?? 0;
          return (
            <article key={item.id} data-item={item.id} className={`${s.card} ${i === idx ? s.cardActive : ''}`}>
              <div className={s.cardTop}>
                <div>
                  <h3>{item.name}</h3>
                  {item.tag && <span className={s.tag}>{item.tag}</span>}
                </div>
                <span className={s.price}>{rupee(item.price)}</span>
              </div>
              <div className={`${s.photo} ${item.art ? s.photoArt : ''}`}>
                <img src={item.img} alt={item.art ? '' : item.name} loading="lazy" />
              </div>
              <p className={s.desc}>{item.desc}</p>
              <div className={s.addSlot}>
                {qty === 0 ? (
                  <button className={s.add} onClick={() => onAdd(item)} aria-label={`Add ${item.name}`} tabIndex={visible ? 0 : -1}>
                    <svg viewBox="0 0 24 24" aria-hidden>
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </button>
                ) : (
                  <Stepper qty={qty} onAdd={() => onAdd(item)} onRemove={() => onRemove(item.id)} name={item.name} tab={visible} />
                )}
              </div>
            </article>
          );
        })}
      </div>
      <div className={s.dots}>
        {items.map((it, i) => (
          <button
            key={it.id}
            className={i === idx ? s.dotOn : ''}
            onClick={() => jump(i)}
            aria-label={`Show ${it.name}`}
            tabIndex={visible ? 0 : -1}
          />
        ))}
        <span className={s.counter}>
          {idx + 1}/{items.length}
        </span>
      </div>
    </>
  );
}

function Stepper({
  qty,
  onAdd,
  onRemove,
  name,
  tab,
}: {
  qty: number;
  onAdd: () => void;
  onRemove: () => void;
  name: string;
  tab: boolean;
}) {
  return (
    <div className={s.stepper}>
      <button onClick={onRemove} aria-label={`Remove one ${name}`} tabIndex={tab ? 0 : -1}>
        −
      </button>
      <span key={qty} className={s.qty}>
        {qty}
      </span>
      <button onClick={onAdd} aria-label={`Add one more ${name}`} tabIndex={tab ? 0 : -1}>
        +
      </button>
    </div>
  );
}

/* ---------- Floating pill tab bar ---------- */

function TabBar(props: {
  active: string;
  shrunk: boolean;
  searching: boolean;
  query: string;
  setQuery: (q: string) => void;
  searchRef: React.RefObject<HTMLInputElement | null>;
  onCat: (id: string) => void;
  onSearch: () => void;
  onCloseSearch: () => void;
  onPlate: () => void;
  count: number;
  bump: number;
}) {
  const { active, shrunk, searching, query, setQuery, searchRef, onCat, onSearch, onCloseSearch, onPlate, count, bump } =
    props;
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);

  // Slide the highlight under the active tab
  useLayoutEffect(() => {
    const measure = () => {
      const b = btnRefs.current[active];
      if (b) setPill({ left: b.offsetLeft, width: b.offsetWidth });
    };
    measure();
    const t = setTimeout(measure, 320); // after the shrink/grow transition
    window.addEventListener('resize', measure);
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', measure);
    };
  }, [active, shrunk, searching]);

  const icons: Record<string, React.ReactNode> = { fries: <FriesIcon />, bowls: <BowlIcon />, signature: <StarIcon /> };

  return (
    <nav className={`${s.bar} ${shrunk ? s.barShrunk : ''} ${searching ? s.barSearching : ''}`} aria-label="Menu sections">
      {searching ? (
        <div className={s.searchBox}>
          <SearchIcon />
          <input
            ref={searchRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search fries, bowls, Oreo…"
            aria-label="Search the menu"
            enterKeyHint="search"
          />
          <button onClick={onCloseSearch} className={s.searchClose} aria-label="Close search">
            ✕
          </button>
        </div>
      ) : (
        <>
          <div className={s.tabs}>
            {pill && <span className={s.pill} style={{ transform: `translateX(${pill.left}px)`, width: pill.width }} />}
            {MENU.map((c) => (
              <button
                key={c.id}
                ref={(el) => {
                  btnRefs.current[c.id] = el;
                }}
                className={`${s.tab} ${active === c.id ? s.tabOn : ''}`}
                onClick={() => onCat(c.id)}
                aria-current={active === c.id ? 'true' : undefined}
              >
                <span className={s.tabIcon}>{icons[c.id]}</span>
                <span className={s.tabLabel}>{c.short}</span>
              </button>
            ))}
          </div>
          <button className={s.round} onClick={onSearch} aria-label="Search the menu">
            <SearchIcon />
          </button>
          <button className={`${s.round} ${s.roundPlate}`} onClick={onPlate} aria-label={`My plate, ${count} items`}>
            <span key={bump} className={bump ? s.wiggle : ''}>
              <PlateIcon />
            </span>
            {count > 0 && (
              <span key={`b${count}`} className={s.badge}>
                {count}
              </span>
            )}
          </button>
        </>
      )}
    </nav>
  );
}

/* ---------- Icons ---------- */

const Chevron = ({ open }: { open: boolean }) => (
  <svg className={`${s.chev} ${open ? s.chevOpen : ''}`} viewBox="0 0 24 24" aria-hidden>
    <path d="M6 9l6 6 6-6" />
  </svg>
);
const FriesIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <path d="M7 9l-1-6M10.5 9l-.5-7M14 9l.5-7M17 9l1-6" />
    <path d="M5 9h14l-2 12H7z" />
  </svg>
);
const BowlIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <path d="M3 11h18a9 9 0 0 1-18 0z" />
    <path d="M8 8c0-2 2-2 2-4M12 8c0-2 2-2 2-4" />
  </svg>
);
const StarIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
  </svg>
);
const SearchIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4.5 4.5" />
  </svg>
);
const PlateIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </svg>
);
