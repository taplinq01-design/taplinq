import { vcardResponse } from '../../b1/BeyondBobaCard';
import { pizzaVcard } from '../pizza';

/* /pizza-studio-sobo/pizza-studio-sobo.vcf: contact file behind the "Save Contact" button. */

export const dynamic = 'force-static';

export function GET() {
  return vcardResponse(pizzaVcard(), 'Pizza-Studio-SOBO.vcf');
}
