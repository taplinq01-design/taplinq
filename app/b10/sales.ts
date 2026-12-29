/* MULTIWORLD sales executive card (/b10), no person's name. Printed on the card's QR: https://taplinq.in/b10 */

export const MULTIWORLD = {
  name: 'MULTIWORLD',
  role: 'Sales Executive',
  /** E.164 */
  phone: '+919022405320',
  address: 'Tyre House-1, Alibhai Premji Road, above Mumbai Dakshin Bar and Kitchen, Grant Road, Mumbai – 400 007.',
  maps: 'https://maps.app.goo.gl/pbqkwT9TRoYHhcKC9',
  channel: 'https://whatsapp.com/channel/0029Vb7Yys14yltMni5OMs1r',
  vcfPath: '/b10/sales.vcf',
};

/** vCard 3.0 text for the "Save Contact" button. */
export function multiworldVcard() {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:;MULTIWORLD Sales;;;',
    'FN:MULTIWORLD Sales Executive',
    'ORG:MULTIWORLD',
    'TITLE:Sales Executive',
    `TEL;TYPE=WORK,VOICE:${MULTIWORLD.phone}`,
    `URL:${MULTIWORLD.channel}`,
    'ADR;TYPE=WORK:;;Tyre House-1\\, Alibhai Premji Road\\, above Mumbai Dakshin Bar and Kitchen;Grant Road\\, Mumbai;Maharashtra;400007;India',
    'NOTE:Laptop battery and adapter\\, Grant Road',
    'END:VCARD',
    '',
  ].join('\r\n');
}
