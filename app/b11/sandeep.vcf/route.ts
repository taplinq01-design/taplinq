import { vcardResponse } from '../../b1/BeyondBobaCard';
import { SANDEEP, mindworkVcard } from '../../b11/mindwork';

/* /b11/sandeep.vcf: contact file behind the "Save Contact" button on /b11. */

export const dynamic = 'force-static';

export function GET() {
  return vcardResponse(mindworkVcard(SANDEEP), 'Sandeep_Jain_MINDWORK_TECHNOLOGIES.vcf');
}
