import { NextResponse } from 'next/server';

/* /b5: Jitu Jain card. Plain redirect to his Instagram (gainz.gallery_). 302 + no-cache so the target can be changed later. */

export const dynamic = 'force-dynamic';

export function GET() {
  const res = NextResponse.redirect('https://www.instagram.com/gainz.gallery_/', 302);
  res.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  return res;
}
