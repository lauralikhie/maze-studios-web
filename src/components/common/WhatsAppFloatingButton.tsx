import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '@/config/siteConfig';

export function WhatsAppFloatingButton() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Maze Studio on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#1F7A4C] px-4 py-3 text-sm font-medium text-white shadow-elevated transition-all duration-300 hover:bg-[#19653F] hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F7A4C] focus-visible:ring-offset-2 sm:bottom-7 sm:right-7 sm:px-5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
