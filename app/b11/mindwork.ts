/* MINDWORK TECHNOLOGIES cards. Printed QR codes: taplinq.in/b11 (Sandeep Jain), /b12 (Suresh Dewasi), /b13 (Ankit). */

export type MindworkPerson = {
  name: string;
  role: string;
  /** E.164 */
  phone: string;
  vcfPath: string;
  /** vCard N field: "Family;Given;;;" */
  vcardName: string;
};

export const MINDWORK = {
  address: 'Shop No. 384, B Wing, Vashi Plaza, Sector 17, Vashi, Navi Mumbai – 400 703.',
  /** Opens the "Vashi Plaza" place on Google Maps. */
  maps: 'https://www.google.com/maps/search/?api=1&query=Vashi+Plaza+Sector+17+Vashi+Navi+Mumbai&query_place_id=ChIJdyMPmo3B5zsRHTj9VxSoaes',
  channel: 'https://whatsapp.com/channel/0029Vb7Yys14yltMni5OMs1r',
};

export const SANDEEP: MindworkPerson = {
  name: 'Sandeep Jain',
  role: 'Proprietor',
  phone: '+919867073616',
  vcfPath: '/b11/sandeep.vcf',
  vcardName: 'Jain;Sandeep;;;',
};

export const SURESH: MindworkPerson = {
  name: 'Suresh Dewasi',
  role: 'Sales Executive',
  phone: '+919950875295',
  vcfPath: '/b12/suresh.vcf',
  vcardName: 'Dewasi;Suresh;;;',
};

export const ANKIT: MindworkPerson = {
  name: 'Ankit',
  role: 'Sales Executive',
  phone: '+918690864651',
  vcfPath: '/b13/ankit.vcf',
  vcardName: ';Ankit;;;',
};

/** vCard 3.0 text for the "Save Contact" button. */
export function mindworkVcard(person: MindworkPerson) {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${person.vcardName}`,
    `FN:${person.name} (MINDWORK TECHNOLOGIES)`,
    'ORG:MINDWORK TECHNOLOGIES',
    `TITLE:${person.role}`,
    `TEL;TYPE=WORK,VOICE:${person.phone}`,
    `URL:${MINDWORK.channel}`,
    'ADR;TYPE=WORK:;;Shop No. 384\\, B Wing\\, Vashi Plaza\\, Sector 17;Vashi\\, Navi Mumbai;Maharashtra;400703;India',
    'NOTE:Laptops\\, battery\\, adapters\\, cables\\, antivirus',
    'END:VCARD',
    '',
  ].join('\r\n');
}
