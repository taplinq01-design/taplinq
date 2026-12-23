import { vcardResponse } from '../../b1/BeyondBobaCard';
import { dosaVcard } from '../dosa';

/* /dosa-corner/dosa-corner.vcf: contact file behind the "Save Contact" button. */

export const dynamic = 'force-static';

export function GET() {
  return vcardResponse(dosaVcard(), 'Dosa-Corner.vcf');
}
