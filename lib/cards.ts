import cardsJson from '../cards.json';

export type Card = {
  destination: string | null;
  business: string | null;
  assignedOn: string | null;
};

export type CardTable = Record<string, Card>;

const cards = cardsJson as CardTable;

/**
 * Matches card paths in a forgiving way:
 *   /r1  /R1  /r1/  /r01  /R001/  -> card "r1"
 * Anything else (/, /about, /r1/x, /rabc) is not a card path.
 */
const CARD_PATH = /^\/r0*(\d+)\/?$/i;

/** Only real web links are allowed as destinations. */
function isSafeUrl(value: unknown): value is string {
  if (typeof value !== 'string' || value.trim() === '') return false;
  try {
    const u = new URL(value.trim());
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

export type CardMatch = {
  /** Normalised card id, e.g. "r3" */
  card: string;
  /** Where to send the visitor, or null if the card is unsold/unknown */
  destination: string | null;
};

/**
 * Returns null if the path is not a card path.
 * Otherwise returns the card id and its destination (null = send to /coming-soon).
 */
export function resolveCardPath(pathname: string, table: CardTable = cards): CardMatch | null {
  const m = CARD_PATH.exec(pathname);
  if (!m) return null;
  const card = `r${parseInt(m[1], 10)}`;
  const entry = Object.prototype.hasOwnProperty.call(table, card) ? table[card] : undefined;
  const destination = entry && isSafeUrl(entry.destination) ? entry.destination.trim() : null;
  return { card, destination };
}
