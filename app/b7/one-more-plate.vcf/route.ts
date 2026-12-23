import { vcardResponse } from '../../b1/BeyondBobaCard';
import { oneMorePlateVcard } from '../onemoreplate';

/* /b7/one-more-plate.vcf: contact file behind the "Save Contact" button on /b7. */

export const dynamic = 'force-static';

export function GET() {
  return vcardResponse(oneMorePlateVcard(), 'One-More-Plate.vcf');
}
