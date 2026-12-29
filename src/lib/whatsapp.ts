import { siteConfig } from '../config/site';

/**
 * Construye el enlace oficial de WhatsApp usando el número principal centralizado.
 */
export function buildWhatsAppUrl(
  message: string = siteConfig.contact.defaultWhatsappMessage,
  phoneDigits: string = siteConfig.contact.whatsappPrimary.digits
): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message.trim());
  return `https://wa.me/${cleanDigits}?text=${encodedMessage}`;
}

/**
 * Construye un enlace tel: limpio para llamadas telefónicas desde móvil.
 */
export function buildTelUrl(tel: string): string {
  return `tel:${tel.replace(/[^\d+]/g, '')}`;
}
