import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { Aurora } from '@/components/Aurora';
import { ArrowRight } from '@/components/Icons';
import { Logo } from '@/components/Logo';
import { TapCard } from '@/components/TapCard';
import { CardId } from './CardId';

export const metadata: Metadata = {
  title: 'Card ready to be activated',
  description: 'This Taplinq card is ready to be activated.',
  robots: { index: false, follow: true },
};

export default function ComingSoon() {
  return (
    <main className="status-page">
      <Aurora />
      <div className="status-page__inner">
        <Link href="/" aria-label="Taplinq home" className="status-page__logo">
          <Logo height={34} animated />
        </Link>
        <div className="status-page__card">
          <TapCard />
        </div>
        <Suspense fallback={null}>
          <CardId />
        </Suspense>
        <h1 className="status-page__title">
          This Taplinq card is ready to be <span className="accent">activated</span>
        </h1>
        <p className="status-page__text">
          It isn&apos;t linked to a business yet. Once it is, tapping or scanning it will open that place&apos;s Google
          review page.
        </p>
        <Link href="/" className="btn btn--ghost">
          Want cards for your business? <ArrowRight />
        </Link>
      </div>
    </main>
  );
}
