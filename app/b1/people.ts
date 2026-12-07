import type { BeyondBobaPerson } from './BeyondBobaCard';

/* Beyond Boba business-card people. Each one has a page (/bN) and a contact file (/bN/<name>.vcf). */

/** /b1 */
export const VIJAY: BeyondBobaPerson = {
  first: 'Vijay',
  last: 'Nandu',
  phone: '+919322205557',
  vcfPath: '/b1/vijay-nandu.vcf',
};

/** /b2 */
export const DHRUVI: BeyondBobaPerson = {
  first: 'Dhruvi',
  last: 'Nandu',
  phone: '+918108305557',
  vcfPath: '/b2/dhruvi-nandu.vcf',
};
