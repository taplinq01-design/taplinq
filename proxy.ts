import { NextResponse, type NextRequest } from 'next/server';
import { resolveCardPath } from './lib/cards';

/*
 * Card redirects: /r1, /r2, ... -> destination in cards.json (302, never cached).
 *
 * IMPORTANT: printed NFC chips and QR codes point at these URLs forever.
 *  - Always 302 (temporary). Never 301/308 for card paths, or browsers cache them.
 *  - Never change the /rN pattern.
 */

const NO_CACHE: Record<string, string> = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
  'CDN-Cache-Control': 'no-store',
  'Vercel-CDN-Cache-Control': 'no-store',
  Pragma: 'no-cache',
  Expires: '0',
  'X-Robots-Tag': 'noindex',
};

/*
 * Legacy host: taplinq-nu.vercel.app is printed on cards r1-r10 only. On that host we serve
 * just those cards (plus /coming-soon, which unsold ones land on, and static files) and send
 * every other page to the main domain with a 302 (temporary, so it can be undone any time).
 * Any other host (taplinq.in, localhost, previews) is not affected.
 */
const LEGACY_HOST = 'taplinq-nu.vercel.app';
const LEGACY_MAX_CARD = 10;
const MAIN_ORIGIN = 'https://taplinq.in';

function isLegacyHost(request: NextRequest): boolean {
  const host = (request.headers.get('host') ?? '').toLowerCase().split(':')[0];
  return host === LEGACY_HOST;
}

function toMainDomain(request: NextRequest): NextResponse {
  const { pathname, search } = request.nextUrl;
  const res = NextResponse.redirect(`${MAIN_ORIGIN}${pathname}${search}`, 302);
  for (const [k, v] of Object.entries(NO_CACHE)) res.headers.set(k, v);
  return res;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const legacy = isLegacyHost(request);

  const match = resolveCardPath(pathname);
  if (match && legacy && parseInt(match.card.slice(1), 10) > LEGACY_MAX_CARD) {
    // r11+ are printed with taplinq.in only.
    return toMainDomain(request);
  }
  if (match) {
    const target =
      match.destination ?? new URL(`/coming-soon?card=${encodeURIComponent(match.card)}`, request.url);
    const res = NextResponse.redirect(target, 302);
    for (const [k, v] of Object.entries(NO_CACHE)) res.headers.set(k, v);
    res.headers.set('X-Taplinq-Card', match.card);
    return res;
  }

  // Tidy trailing slashes on normal pages (/coming-soon/ -> /coming-soon).
  // Card paths never reach here, so they are never permanently redirected.
  // Plain URL (not nextUrl.clone(), which put the slash back and caused a redirect loop).
  if (pathname.length > 1 && pathname.endsWith('/')) {
    const url = new URL(request.url);
    url.pathname = pathname.replace(/\/+$/, '') || '/';
    return NextResponse.redirect(url, 308);
  }

  if (legacy && pathname !== '/coming-soon') return toMainDomain(request);

  return NextResponse.next();
}

export const config = {
  // Run on page paths only; skip Next internals and files with an extension (images, icons, etc.).
  matcher: ['/((?!_next/|.*\\.[A-Za-z0-9]+$).*)'],
};
