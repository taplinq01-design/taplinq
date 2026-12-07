import { beyondBobaVcard, vcardResponse } from '../../b1/BeyondBobaCard';
import { DHRUVI } from '../../b1/people';

/* /b2/dhruvi-nandu.vcf: contact file behind the "Save Contact" button on /b2. */

export const dynamic = 'force-static';

export function GET() {
  return vcardResponse(beyondBobaVcard(DHRUVI), 'Dhruvi_Nandu.vcf');
}
