import site from '../site.config.json';

export const SITE = site;

/** WhatsApp click-to-chat link built from site.config.json */
export function whatsappLink(message: string = site.whatsappMessage): string {
  const number = String(site.whatsappNumber).replace(/[^\d]/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
