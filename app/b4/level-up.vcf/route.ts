import { vcardResponse } from '../../b1/BeyondBobaCard';
import { levelUpVcard } from '../levelup';

/* /b4/level-up.vcf: contact file behind the "Save Contact" button on /b4. */

export const dynamic = 'force-static';

export function GET() {
  return vcardResponse(levelUpVcard(), 'Level_Up_Gaming_Lounge.vcf');
}
