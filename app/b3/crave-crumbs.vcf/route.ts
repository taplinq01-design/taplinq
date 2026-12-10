import { vcardResponse } from '../../b1/BeyondBobaCard';
import { craveVcard } from '../crave';

/* /b3/crave-crumbs.vcf: contact file behind the "Save Contact" button on /b3. */

export const dynamic = 'force-static';

export function GET() {
  return vcardResponse(craveVcard(), 'Crave_Crumbs.vcf');
}
