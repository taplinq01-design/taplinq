/* /travel-agency: details from the Shree Ganesh Travels poster. The printed QR points to taplinq.in/travel-agency. */

export const AGENCY = {
  owner: 'Hiralal Jain',
  /** E.164 */
  phone: '+919320751999',
  address: '7th Lane, Shuklaji Street, Kamathipura, Mumbai – 400 008',
  /** Corner of 7th Lane and Shuklaji Street. The shop itself has no Google Maps listing. */
  maps: 'https://www.google.com/maps/dir/?api=1&destination=18.96543,72.82492',
};

/** Same places, same order as the poster. */
export const STOPS = [
  ['मंडार', 'Mandar'],
  ['बड़गांव', 'Badgaon'],
  ['रानीवाड़ा', 'Raniwara'],
  ['भीनमाल', 'Bhinmal'],
  ['बागोड़ा', 'Bagoda'],
  ['सियावट', 'Siyawat'],
  ['सायला', 'Sayla'],
  ['जीवाणा', 'Jiwana'],
  ['बालोतरा', 'Balotra'],
  ['पचपदरा', 'Pachpadra'],
  ['जालोर', 'Jalore'],
] as const;

export function whatsapp(text: string) {
  return `https://wa.me/${AGENCY.phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
}

export const VCARD = [
  'BEGIN:VCARD',
  'VERSION:3.0',
  'N:Jain;Hiralal;;;',
  'FN:Hiralal Jain (Shree Ganesh Travels)',
  'ORG:Shree Ganesh Travels\\, Mumbai',
  `TEL;TYPE=WORK,VOICE:${AGENCY.phone}`,
  'URL:https://taplinq.in/travel-agency',
  'ADR;TYPE=WORK:;;7th Lane\\, Shuklaji Street\\, Kamathipura;Mumbai;Maharashtra;400008;India',
  'NOTE:Daily A/C sleeper bus from Mumbai to Bhinmal\\, Jalore\\, Balotra and nearby',
  'END:VCARD',
  '',
].join('\r\n');
