import logo from './logo-data.json';

type Props = {
  /** "dark" = for dark backgrounds (white "Tap"), "light" = original navy "Tap" */
  variant?: 'dark' | 'light';
  className?: string;
  height?: number;
  animated?: boolean;
};

export function Logo({ variant = 'dark', className, height = 28, animated = false }: Props) {
  const tap = variant === 'dark' ? '#FFFFFF' : '#0F1B2D';
  const teal = variant === 'dark' ? 'var(--teal)' : '#009E8E';
  const width = Math.round((logo.width / logo.height) * height);
  return (
    <svg
      viewBox={logo.viewBox}
      width={width}
      height={height}
      className={className}
      role="img"
      aria-label="Taplinq"
    >
      <path fill={tap} d={logo.tap} />
      <path fill={teal} d={logo.linq} />
      <path
        className={animated ? 'logo-waves' : undefined}
        fill="none"
        stroke={teal}
        strokeWidth={logo.waveStroke}
        strokeLinecap="round"
        d={logo.waves}
      />
    </svg>
  );
}
