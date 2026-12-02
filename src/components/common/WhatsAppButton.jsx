import { MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../../data/siteData';

export default function WhatsAppButton() {
  return (
    <a
      href={CONTACT_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Click to WhatsApp us For Instant Booking"
      title="Click to WhatsApp us For Instant Booking!"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-forest text-ivory border border-bronze/40 px-4 py-3 shadow-md hover:bg-forest-dark transition-colors duration-200"
    >
      <MessageCircle className="w-4 h-4 text-bronze" aria-hidden="true" />
      <span className="hidden sm:inline text-xs font-semibold tracking-[0.08em] uppercase">
        WhatsApp Booking
      </span>
    </a>
  );
}
