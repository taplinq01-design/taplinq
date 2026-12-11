import { vcardResponse } from '../../b1/BeyondBobaCard';
import { multiworldVcard } from '../multiworld';

/* /b6/multiworld.vcf: contact file behind the "Save Contact" button on /b6. */

export const dynamic = 'force-static';

export function GET() {
  return vcardResponse(multiworldVcard(), 'MULTIWORLD.vcf');
}
