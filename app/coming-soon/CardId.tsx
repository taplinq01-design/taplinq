'use client';

import { useSearchParams } from 'next/navigation';

/** Shows which card was tapped (e.g. "Card R3"), handy when setting cards up. */
export function CardId() {
  const card = useSearchParams().get('card');
  if (!card || !/^r\d{1,5}$/i.test(card)) return null;
  return <p className="status-page__chip">Card {card.toUpperCase()}</p>;
}
