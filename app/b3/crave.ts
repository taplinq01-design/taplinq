/* Crave Crumbs (/b3) details. Address and phone as listed on their Google Maps profile. */

export const CRAVE = {
  name: 'Crave Crumbs',
  /** E.164 */
  phone: '+919137321936',
  address: 'Sane Guruji Marg, opp. Hindamata Hotel, Bane Compound, Tardeo, Mumbai – 400 034.',
  maps:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Crave Crumbs, Sane Guruji Marg, Bane Compound, Tardeo, Mumbai 400034'),
  /** Static file in /public/b3. Replace the file to update the menu. */
  menuPdf: '/b3/crave-crumbs-menu.pdf',
  vcfPath: '/b3/crave-crumbs.vcf',
};

/** vCard 3.0 text for the "Save Contact" button. */
export function craveVcard() {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:;Crave Crumbs;;;',
    'FN:Crave Crumbs',
    'ORG:Crave Crumbs',
    `TEL;TYPE=WORK,VOICE:${CRAVE.phone}`,
    'ADR;TYPE=WORK:;;Sane Guruji Marg\\, opp. Hindamata Hotel\\, Bane Compound\\, Tardeo;Mumbai;Maharashtra;400034;India',
    'NOTE:Waffles\\, snacks & more',
    'END:VCARD',
    '',
  ].join('\r\n');
}
