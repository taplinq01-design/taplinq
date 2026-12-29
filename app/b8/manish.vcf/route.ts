import { vcardResponse } from '../../b1/BeyondBobaCard';
import { multiworldVcard } from '../manish';

/* /b8/manish.vcf: contact file behind the "Save Contact" button on /b8. */

export const dynamic = 'force-static';

export function GET() {
  return vcardResponse(multiworldVcard(), 'Manish_Jain_MULTIWORLD.vcf');
}
