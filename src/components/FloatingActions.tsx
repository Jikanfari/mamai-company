import { Phone } from 'lucide-react';
import { COMPANY_INFO, HERO_CONTENT, buildWhatsAppUrl } from '../data/companyData';
import { WhatsAppIcon } from './WhatsAppIcon';

/**
 * Persistent bottom-right floating action controls:
 * - Mobile: Compact Quick Call + WhatsApp buttons (44px tall to meet mobile touch target & 15% sticky height cap)
 * - Tablet/Desktop: Crisp non-intrusive floating WhatsApp chat action
 */
export function FloatingActions() {
  const whatsappUrl = buildWhatsAppUrl(HERO_CONTENT.whatsappGreeting);

  return (
    <div
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5"
      aria-label="Quick Contact Actions"
    >
      {/* Quick-call button for mobile visitors */}
      <a
        href={COMPANY_INFO.phoneHref}
        aria-label="Call Mamai Universal Services"
        className="md:hidden inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-full bg-[var(--brand-primary)] text-white text-xs font-semibold shadow-lg border border-slate-700 hover:bg-[var(--brand-slate)] transition-colors whitespace-nowrap"
      >
        <Phone className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
        <span>Call</span>
      </a>

      {/* Persistent WhatsApp button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Mamai Universal Services on WhatsApp"
        className="inline-flex items-center justify-center gap-2 h-11 md:h-12 px-4 md:px-5 rounded-full bg-[var(--brand-whatsapp)] hover:bg-[var(--brand-whatsapp-hover)] text-white text-xs md:text-sm font-semibold shadow-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
      >
        <WhatsAppIcon className="w-4 h-4 md:w-5 md:h-5 shrink-0" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
