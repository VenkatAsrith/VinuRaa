import { SITE_INFO } from '../data/navigation';

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encoded}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  const params = new URLSearchParams({
    subject: subject.trim(),
    body: body.trim(),
  });
  return `mailto:${SITE_INFO.email}?${params.toString()}`;
}
