import { Logo } from './Logo';

/** Decorative QR-style pattern (not a scannable code). Deterministic so it renders the same every time. */
function QrArt({ size = 21 }: { size?: number }) {
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const cells: string[] = [];
  const isFinder = (x: number, y: number) =>
    (x < 8 && y < 8) || (x >= size - 8 && y < 8) || (x < 8 && y >= size - 8);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (isFinder(x, y)) continue;
      if (rnd() > 0.52) cells.push(`M${x} ${y}h1v1h-1z`);
    }
  }
  const finder = (x: number, y: number) =>
    `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`;
  return (
    <svg viewBox={`-1 -1 ${size + 2} ${size + 2}`} className="qr-art" aria-hidden="true">
      <rect x="-1" y="-1" width={size + 2} height={size + 2} rx="1.5" fill="#fff" />
      <path fill="#0F1B2D" fillRule="evenodd" d={finder(0, 0) + finder(size - 7, 0) + finder(0, size - 7)} />
      <path fill="#0F1B2D" d={cells.join('')} />
    </svg>
  );
}

export function TapCard({ className = '', cardId }: { className?: string; cardId?: string }) {
  return (
    <div className={`tap-card ${className}`} aria-hidden="true">
      <div className="tap-card__shine" />
      <div className="tap-card__top">
        <Logo height={22} />
        <span className="tap-card__right">
          {cardId && <span className="tap-card__id">{cardId.toUpperCase()}</span>}
          <span className="tap-card__nfc">
            <i />
            <i />
            <i />
          </span>
        </span>
      </div>
      <div className="tap-card__body">
        <div>
          <p className="tap-card__title">Loved your visit?</p>
          <p className="tap-card__sub">Tap your phone here or scan to leave us a review</p>
          <div className="tap-card__stars">★★★★★</div>
        </div>
        <QrArt />
      </div>
    </div>
  );
}
