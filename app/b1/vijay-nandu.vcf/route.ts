/*
 * /b1/vijay-nandu.vcf: contact file behind the "Save Contact" button on /b1.
 * Served as text/vcard so iPhone and Android open it as a contact.
 */

export const dynamic = 'force-static';

const VCARD = [
  'BEGIN:VCARD',
  'VERSION:3.0',
  'N:Nandu;Vijay;;;',
  'FN:Vijay Nandu',
  'ORG:Panchsheel Food and Beverages',
  'TEL;TYPE=CELL,VOICE:+919322205557',
  'ADR;TYPE=WORK:;;Shop No. 5\\, Tara Baug\\, Raja Rammohan Rai Marg\\, Charni Road;Mumbai;Maharashtra;400004;India',
  'NOTE:Beyond Boba',
  'END:VCARD',
  '',
].join('\r\n');

export function GET() {
  return new Response(VCARD, {
    headers: {
      'Content-Type': 'text/vcard; charset=utf-8',
      'Content-Disposition': 'inline; filename="Vijay_Nandu.vcf"',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
}
