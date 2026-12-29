import { vcardResponse } from '../../b1/BeyondBobaCard';
import { multiworldVcard } from '../sandeep';

/* /b9/sandeep.vcf: contact file behind the "Save Contact" button on /b9. */

export const dynamic = 'force-static';

export function GET() {
  return vcardResponse(multiworldVcard(), 'Sandeep_Jain_MULTIWORLD.vcf');
}
