import { buildWhatsAppUrl } from '../data/siteData';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl('Hi Rammutle Enterprise, I would like to request a quote.')}
      className="floating-whatsapp"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Rammutle Enterprise on WhatsApp"
    >
      <i className="fa-brands fa-whatsapp" aria-hidden="true" />
      <span>WhatsApp Quote</span>
    </a>
  );
}
