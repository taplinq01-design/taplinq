import { vcardResponse } from '../../b1/BeyondBobaCard';
import { multiworldVcard } from '../sales';

/* /b10/sales.vcf: contact file behind the "Save Contact" button on /b10. */

export const dynamic = 'force-static';

export function GET() {
  return vcardResponse(multiworldVcard(), 'MULTIWORLD_Sales_Executive.vcf');
}
