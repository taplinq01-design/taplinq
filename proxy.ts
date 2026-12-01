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

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const match = resolveCardPath(pathname);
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
  if (pathname.length > 1 && pathname.endsWith('/')) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/\/+$/, '') || '/';
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  // Run on page paths only; skip Next internals and files with an extension (images, icons, etc.).
  matcher: ['/((?!_next/|.*\\.[A-Za-z0-9]+$).*)'],
};
