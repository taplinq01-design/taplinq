import { vcardResponse } from '../../b1/BeyondBobaCard';
import { SURESH, mindworkVcard } from '../../b11/mindwork';

/* /b12/suresh.vcf: contact file behind the "Save Contact" button on /b12. */

export const dynamic = 'force-static';

export function GET() {
  return vcardResponse(mindworkVcard(SURESH), 'Suresh_Dewasi_MINDWORK_TECHNOLOGIES.vcf');
}
