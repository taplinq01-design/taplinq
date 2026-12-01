import type { Metadata } from 'next';
import Link from 'next/link';
import { Aurora } from '@/components/Aurora';
import { ArrowRight } from '@/components/Icons';
import { Logo } from '@/components/Logo';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="status-page">
      <Aurora />
      <div className="status-page__inner">
        <Link href="/" aria-label="Taplinq home" className="status-page__logo">
          <Logo height={34} />
        </Link>
        <p className="status-page__code" aria-hidden="true">
          404
        </p>
        <h1 className="status-page__title">
          Nothing to <span className="accent">tap</span> here
        </h1>
        <p className="status-page__text">
          This page doesn&apos;t exist. If you tapped a Taplinq card, try tapping or scanning it again.
        </p>
        <Link href="/" className="btn btn--light">
          Go to Taplinq <ArrowRight />
        </Link>
      </div>
    </main>
  );
}
