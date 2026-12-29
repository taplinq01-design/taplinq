import { vcardResponse } from '../../b1/BeyondBobaCard';
import { ANKIT, mindworkVcard } from '../../b11/mindwork';

/* /b13/ankit.vcf: contact file behind the "Save Contact" button on /b13. */

export const dynamic = 'force-static';

export function GET() {
  return vcardResponse(mindworkVcard(ANKIT), 'Ankit_MINDWORK_TECHNOLOGIES.vcf');
}
