/* MINDWORK TECHNOLOGIES card for Sandeep Jain (/b11). Printed on the card's QR: https://taplinq.in/b11 */

export const MINDWORK = {
  name: 'MINDWORK TECHNOLOGIES',
  owner: 'Sandeep Jain',
  /** E.164 */
  phone: '+919867073616',
  channel: 'https://whatsapp.com/channel/0029Vb7Yys14yltMni5OMs1r',
  vcfPath: '/b11/sandeep.vcf',
};

/** vCard 3.0 text for the "Save Contact" button. */
export function mindworkVcard() {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Jain;Sandeep;;;',
    'FN:Sandeep Jain (MINDWORK TECHNOLOGIES)',
    'ORG:MINDWORK TECHNOLOGIES',
    'TITLE:Proprietor',
    `TEL;TYPE=WORK,VOICE:${MINDWORK.phone}`,
    `URL:${MINDWORK.channel}`,
    'NOTE:Laptops\\, battery\\, adapters\\, cables\\, antivirus',
    'END:VCARD',
    '',
  ].join('\r\n');
}
