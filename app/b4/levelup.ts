/* Level Up Gaming Lounge (/b4) details. Address and phone as listed on their Google Maps profile. */

export const LEVELUP = {
  name: 'Level Up Gaming Lounge',
  /** E.164 */
  phone: '+919324632310',
  address: 'Shop No. 1 & 2, Bismillah Castle, 1st Floor, Maulana Azad Rd, Two Tanks, Mumbai – 400 008.',
  maps:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Level Up Gaming Lounge, Bismillah Castle, Maulana Azad Rd, Two Tanks, Mumbai 400008') +
    '&query_place_id=ChIJoRvYuqbP5zsRWSn6DiVeKek',
  instagram: 'https://www.instagram.com/levelupgaminglounge/',
  review: 'https://search.google.com/local/writereview?placeid=ChIJoRvYuqbP5zsRWSn6DiVeKek',
  vcfPath: '/b4/level-up.vcf',
};

/** vCard 3.0 text for the "Save Contact" button. */
export function levelUpVcard() {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:;Level Up Gaming Lounge;;;',
    'FN:Level Up Gaming Lounge',
    'ORG:Level Up Gaming Lounge',
    `TEL;TYPE=WORK,VOICE:${LEVELUP.phone}`,
    `URL:${LEVELUP.instagram}`,
    'ADR;TYPE=WORK:;;Shop No. 1 & 2\\, Bismillah Castle\\, 1st Floor\\, Maulana Azad Rd\\, Two Tanks;Mumbai;Maharashtra;400008;India',
    'NOTE:Play. Compete. Level Up.',
    'END:VCARD',
    '',
  ].join('\r\n');
}
