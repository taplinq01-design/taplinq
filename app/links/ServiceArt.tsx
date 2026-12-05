import { Logo } from '@/components/Logo';
import s from './links.module.css';

/* Hand-drawn product visuals for the /links page (pure CSS + SVG, no photos). */

const Stars = ({ className }: { className?: string }) => (
  <span className={className} aria-hidden="true">
    ★★★★★
  </span>
);

/** Small decorative QR-style pattern (not scannable). */
function MiniQr({ className }: { className?: string }) {
  const size = 17;
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const finder = (x: number, y: number) =>
    `M${x} ${y}h5v5h-5zM${x + 1} ${y + 1}v3h3v-3zM${x + 2} ${y + 2}h1v1h-1z`;
  const cells: string[] = [];
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const inFinder = (x < 6 && y < 6) || (x > size - 7 && y < 6) || (x < 6 && y > size - 7);
      if (!inFinder && rnd() > 0.5) cells.push(`M${x} ${y}h1v1h-1z`);
    }
  return (
    <svg viewBox={`-1 -1 ${size + 2} ${size + 2}`} className={className} aria-hidden="true">
      <rect x="-1" y="-1" width={size + 2} height={size + 2} rx="1" fill="#fff" />
      <path fill="#0F1B2D" fillRule="evenodd" d={finder(0, 0) + finder(size - 5, 0) + finder(0, size - 5)} />
      <path fill="#0F1B2D" d={cells.join('')} />
    </svg>
  );
}

const Waves = ({ className }: { className?: string }) => (
  <span className={`${s.waves} ${className ?? ''}`} aria-hidden="true">
    <i />
    <i />
    <i />
  </span>
);

/** 1. Google review standee: acrylic stand with stars, tap + scan */
export function ReviewStandArt() {
  return (
    <div className={`${s.art} ${s.artReview}`} aria-hidden="true">
      <div className={s.stand}>
        <div className={s.standTop}>
          <Stars className={s.standStars} />
          <p>Loved it? Leave us a review</p>
        </div>
        <div className={s.standBody}>
          <div className={s.standTap}>
            <Waves />
            <span>Tap</span>
          </div>
          <span className={s.standOr}>or</span>
          <div className={s.standScan}>
            <MiniQr className={s.standQr} />
            <span>Scan</span>
          </div>
        </div>
      </div>
      <div className={s.standBase} />
    </div>
  );
}

/** 2. Social media card: follow us, with generic social glyphs */
export function SocialCardArt() {
  return (
    <div className={`${s.art} ${s.artSocial}`} aria-hidden="true">
      <div className={`${s.card} ${s.cardSocial}`}>
        <div className={s.socialTop}>
          <span className={s.socialAvatar}>
            <Logo height={11} />
          </span>
          <div>
            <p className={s.socialName}>yourcafe</p>
            <p className={s.socialMeta}>Tap to follow</p>
          </div>
          <Waves className={s.wavesLight} />
        </div>
        <div className={s.socialGlyphs}>
          {/* camera */}
          <svg viewBox="0 0 24 24">
            <rect x="3" y="3" width="18" height="18" rx="5.5" />
            <circle cx="12" cy="12" r="4.2" />
            <circle cx="17.3" cy="6.7" r="1" className={s.dot} />
          </svg>
          {/* heart */}
          <svg viewBox="0 0 24 24">
            <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z" />
          </svg>
          {/* play */}
          <svg viewBox="0 0 24 24">
            <rect x="2.5" y="5" width="19" height="14" rx="4" />
            <path d="M10 9.2v5.6l4.8-2.8z" className={s.dot} />
          </svg>
          {/* chat */}
          <svg viewBox="0 0 24 24">
            <path d="M4 5h16v11H9l-5 4z" />
          </svg>
        </div>
        <div className={s.socialFollow}>+ Follow</div>
      </div>
    </div>
  );
}

/** 3. Metal steel card: brushed steel, engraved logo, NFC disc */
export function MetalCardArt() {
  return (
    <div className={`${s.art} ${s.artMetal}`} aria-hidden="true">
      <div className={`${s.card} ${s.cardMetal}`}>
        <span className={s.metalShine} />
        <span className={s.metalDisc} />
        <div className={s.metalEngrave}>
          <Logo variant="light" height={20} />
        </div>
        <div className={s.metalLines}>
          <span>YOUR NAME</span>
          <span>Founder · Your Business</span>
        </div>
      </div>
    </div>
  );
}

/** 4. PVC black matte card: matte black, soft logo, NFC disc */
export function MatteCardArt() {
  return (
    <div className={`${s.art} ${s.artMatte}`} aria-hidden="true">
      <div className={`${s.card} ${s.cardMatte}`}>
        <span className={s.matteGrain} />
        <span className={s.matteDisc}>
          <Waves />
        </span>
        <div className={s.matteLogo}>
          <Logo height={20} />
        </div>
        <div className={s.matteLines}>
          <span>YOUR NAME</span>
          <span>Tap to save my contact</span>
        </div>
      </div>
    </div>
  );
}
