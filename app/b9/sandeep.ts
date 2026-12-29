/* MULTIWORLD card for Sandeep Jain (/b9). Printed on the card's QR: https://taplinq.in/b9 */

export const MULTIWORLD = {
  name: 'MULTIWORLD',
  owner: 'Sandeep Jain',
  /** E.164 */
  phone: '+919867073616',
  address: 'Tyre House-1, Alibhai Premji Road, above Mumbai Dakshin Bar and Kitchen, Grant Road, Mumbai – 400 007.',
  maps: 'https://maps.app.goo.gl/pbqkwT9TRoYHhcKC9',
  channel: 'https://whatsapp.com/channel/0029Vb7Yys14yltMni5OMs1r',
  vcfPath: '/b9/sandeep.vcf',
};

/** vCard 3.0 text for the "Save Contact" button. */
export function multiworldVcard() {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Jain;Sandeep;;;',
    'FN:Sandeep Jain (MULTIWORLD)',
    'ORG:MULTIWORLD',
    'TITLE:Authorised Partner',
    `TEL;TYPE=WORK,VOICE:${MULTIWORLD.phone}`,
    `URL:${MULTIWORLD.channel}`,
    'ADR;TYPE=WORK:;;Tyre House-1\\, Alibhai Premji Road\\, above Mumbai Dakshin Bar and Kitchen;Grant Road\\, Mumbai;Maharashtra;400007;India',
    'NOTE:Refurbished laptops\\, Grant Road',
    'END:VCARD',
    '',
  ].join('\r\n');
}
