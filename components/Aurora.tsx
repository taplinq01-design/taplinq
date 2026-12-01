import { MotionBg } from './MotionBg';

/** Moving glow background used behind the hero, CTA and coming-soon / 404 pages. */
export function Aurora({ className = '', flip = false }: { className?: string; flip?: boolean }) {
  return (
    <div className={`aurora ${className}`} aria-hidden="true">
      {/* CSS fallback (visible if WebGL is unavailable) */}
      <span className="aurora__blob a1" />
      <span className="aurora__blob a2" />
      <span className="aurora__blob a3" />
      <MotionBg flip={flip} />
      <svg className="aurora__lines" viewBox="0 0 1200 800" preserveAspectRatio="none">
        <path d="M-50 620 C 300 420, 700 760, 1250 380" />
        <path d="M-50 200 C 400 360, 800 80, 1250 260" />
        <path d="M200 -50 C 380 300, 220 600, 520 900" />
      </svg>
      <span className="aurora__grain" />
      <span className="aurora__fade" />
    </div>
  );
}
