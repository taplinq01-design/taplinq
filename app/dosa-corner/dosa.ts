/* Dosa Corner (Bohri Mohalla) details. Printed on the r15 NFC card: /r15 forwards to /dosa-corner. */

export const DOSA = {
  name: 'Dosa Corner',
  /** E.164 */
  phone: '+917021612334',
  address: 'Shop No. 50A, D Block, SBUT Transit, Khara Tank Road, near Taj Ice Cream, Mumbai – 400 003.',
  /** Google Maps listing (place id from the review link) */
  maps: 'https://www.google.com/maps/dir/?api=1&destination=Dosa%20Corner%20Bohri%20Mohalla%20Mumbai&destination_place_id=ChIJIUnqfz7O5zsRxu1-IGb08uo',
  review: 'https://search.google.com/local/writereview?placeid=ChIJIUnqfz7O5zsRxu1-IGb08uo',
  /** Add the Instagram profile link here and a button appears on the page. Leave empty to hide it. */
  instagram: '',
  /** Static file in /public/dosa-corner. Replace the file to update the menu. */
  menuPdf: '/dosa-corner/dosa-corner-menu.pdf',
  vcfPath: '/dosa-corner/dosa-corner.vcf',
};

/** vCard 3.0 text for the "Save Contact" button. */
export function dosaVcard() {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:;Dosa Corner;;;',
    'FN:Dosa Corner',
    'ORG:Dosa Corner',
    `TEL;TYPE=WORK,VOICE:${DOSA.phone}`,
    `URL:${DOSA.maps}`,
    'ADR;TYPE=WORK:;;20/22\\, Khara Tank Rd\\, Bohri Mohalla\\, Bhendi Bazaar;Byculla\\, Mumbai;Maharashtra;400003;India',
    'NOTE:Dosa Corner\\, Bhori Mohalla',
    'END:VCARD',
    '',
  ].join('\r\n');
}
