import { vcardResponse } from '../../b1/BeyondBobaCard';
import { VCARD } from '../agency';

/* Contact file behind the "Save Contact" button on /travel-agency. */

export const dynamic = 'force-static';

export function GET() {
  return vcardResponse(VCARD, 'Hiralal_Jain_Shree_Ganesh_Travels.vcf');
}
