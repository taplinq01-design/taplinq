/* Pizza Studio SOBO (by Haq_se_chef) details. Printed on the r16 NFC card: /r16 forwards to /pizza-studio-sobo. */

export const PIZZA = {
  name: 'Pizza Studio SOBO',
  /** E.164 */
  phone: '+919082900854',
  address: 'Charni Road East, Khetwadi, Girgaon, Mumbai – 400 004.',
  /** Opens the shop's listing on Google Maps (not directions: customers are already here) */
  maps: 'https://www.google.com/maps/search/?api=1&query=Pizza%20Studio%20SOBO%20Charni%20Road%20Mumbai&query_place_id=ChIJ2_J0GADP5zsR6YmXdKnDfZA',
  /** UPI payment QR image, downloaded by the Pay button */
  paymentQr: '/pizza-studio-sobo/payment-qr.jpg',
  review: 'https://search.google.com/local/writereview?placeid=ChIJ2_J0GADP5zsR6YmXdKnDfZA',
  instagram: 'https://www.instagram.com/pizza_studio_sobo',
  /** Static file in /public/pizza-studio-sobo. Replace the file to update the menu. */
  /** Interactive digital menu (chef photo, then accordion menu). Data in ./menu/menu-data.ts */
  menuPage: '/pizza-studio-sobo/menu',
  menuPdf: '/pizza-studio-sobo/pizza-studio-menu.pdf',
  vcfPath: '/pizza-studio-sobo/pizza-studio-sobo.vcf',
};

/** vCard 3.0 text for the "Save Contact" button. */
export function pizzaVcard() {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:;Pizza Studio SOBO;;;',
    'FN:Pizza Studio SOBO',
    'ORG:Pizza Studio SOBO',
    `TEL;TYPE=WORK,VOICE:${PIZZA.phone}`,
    `URL:${PIZZA.instagram}`,
    'ADR;TYPE=WORK:;;Charni Road East\\, Khetwadi\\, Girgaon;Mumbai;Maharashtra;400004;India',
    'NOTE:Pizza Studio SOBO by Haq_se_chef',
    'END:VCARD',
    '',
  ].join('\r\n');
}
