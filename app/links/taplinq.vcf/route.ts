/*
 * /links/taplinq.vcf: Taplinq's contact file behind the "Save our contact" button on /links.
 * Served as text/vcard so iPhone and Android open it as a contact.
 */

export const dynamic = 'force-static';

const VCARD = [
  'BEGIN:VCARD',
  'VERSION:3.0',
  'N:;;;;',
  'FN:Taplinq',
  'ORG:Taplinq',
  'X-ABShowAs:COMPANY',
  'TEL;TYPE=CELL,VOICE:+918850883465',
  'URL:https://taplinq-nu.vercel.app',
  'ADR;TYPE=WORK:;;;Mumbai;Maharashtra;;India',
  'NOTE:NFC + QR tap cards: Google review cards\\, social media cards\\, metal and PVC NFC business cards.',
  'END:VCARD',
  '',
].join('\r\n');

export function GET() {
  return new Response(VCARD, {
    headers: {
      'Content-Type': 'text/vcard; charset=utf-8',
      'Content-Disposition': 'inline; filename="Taplinq.vcf"',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
}
