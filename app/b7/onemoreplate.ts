/* One More Plate (/b7) details. Name, phone and map location as supplied by the owner. */

export const ONEMOREPLATE = {
  business: 'One More Plate',
  first: 'Yogesh',
  middle: 'Sarita Dattaram',
  last: 'Ambre',
  /** E.164 */
  phone: '+919321619611',
  address: 'Arthur Road Naka, N. M. Joshi Marg, Adarsh Nagar, Chinchpokli, Mumbai – 400 011.',
  /** Google Maps listing (place id from the owner's review link) */
  maps: 'https://www.google.com/maps/place/?q=place_id:ChIJW7wpbBrP5zsRUvnPkjAIpsA',
  vcfPath: '/b7/one-more-plate.vcf',
};

export const ONEMOREPLATE_NAME = `${ONEMOREPLATE.first} ${ONEMOREPLATE.middle} ${ONEMOREPLATE.last}`;

/** vCard 3.0 text for the "Save Contact" button. */
export function oneMorePlateVcard() {
  const o = ONEMOREPLATE;
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${o.last};${o.first};${o.middle};;`,
    `FN:${ONEMOREPLATE_NAME}`,
    `ORG:${o.business}`,
    `TEL;TYPE=CELL,VOICE:${o.phone}`,
    `URL:${o.maps}`,
    'ADR;TYPE=WORK:;;Arthur Road Naka\\, N. M. Joshi Marg\\, Adarsh Nagar;Chinchpokli\\, Mumbai;Maharashtra;400011;India',
    `NOTE:${o.business}\\, Chinchpokli`,
    'END:VCARD',
    '',
  ].join('\r\n');
}
