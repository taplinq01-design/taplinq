import { Star } from './Icons';
import { TapCard } from './TapCard';

export function Phone({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone__notch" />
      <div className="phone__screen">{children}</div>
    </div>
  );
}

/** Step 1: phone hovering over the card, NFC ripple */
export function ScreenTap() {
  return (
    <div className="screen screen--tap">
      <div className="screen-tap__card">
        <TapCard />
      </div>
      <div className="screen-tap__ripple">
        <span />
        <span />
        <span />
      </div>
      <div className="screen-tap__toast">
        <span className="dot" /> Opening review page…
      </div>
    </div>
  );
}

/** Step 2: a generic "rate your visit" sheet (illustrative, not Google's UI) */
export function ScreenReview() {
  return (
    <div className="screen screen--review">
      <div className="review__head">
        <div className="review__avatar">C</div>
        <div>
          <p className="review__name">Your Cafe, Bandra</p>
          <p className="review__meta">Posting publicly</p>
        </div>
      </div>
      <div className="review__stars">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} size={30} className={`review__star s${i}`} />
        ))}
      </div>
      <div className="review__box">
        <span className="review__typing">Amazing cold brew and the friendliest staff. Will be back!</span>
      </div>
      <div className="review__post">Post</div>
    </div>
  );
}

/** Step 3: reviews climbing (illustrative numbers) */
export function ScreenGrowth() {
  const bars = [18, 24, 22, 34, 41, 52, 61, 78, 92];
  return (
    <div className="screen screen--growth">
      <p className="growth__label">Google reviews</p>
      <p className="growth__big">
        <span className="growth__num">+74</span>
        <span className="growth__unit">this quarter</span>
      </p>
      <div className="growth__rating">
        <Star size={14} /> 4.8 average rating
      </div>
      <div className="growth__chart">
        {bars.map((h, i) => (
          <span key={i} style={{ '--h': `${h}%`, '--d': `${i * 70}ms` } as React.CSSProperties} />
        ))}
      </div>
      <p className="growth__note">Illustration</p>
    </div>
  );
}
