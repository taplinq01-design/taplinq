import { beyondBobaVcard, vcardResponse } from '../BeyondBobaCard';
import { VIJAY } from '../people';

/* /b1/vijay-nandu.vcf: contact file behind the "Save Contact" button on /b1. */

export const dynamic = 'force-static';

export function GET() {
  return vcardResponse(beyondBobaVcard(VIJAY), 'Vijay_Nandu.vcf');
}
