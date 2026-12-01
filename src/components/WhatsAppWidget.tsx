import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../data/workshopData';

export function WhatsAppWidget() {
  return (
    <a
      href={buildWhatsAppLink(
        'Hello Accurate Milling Works, I have an industrial machining enquiry and would like to share drawing details.',
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Accurate Milling Works on WhatsApp"
      className="no-print fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-orange-500 px-4 py-3 text-sm font-semibold text-azure-950 shadow-xl shadow-azure-950/30 ring-2 ring-orange-200 transition hover:scale-105 hover:bg-orange-400"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Quote</span>
    </a>
  );
}
