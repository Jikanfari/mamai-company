import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X, Phone } from 'lucide-react';
import {
  COMPANY_INFO,
  HERO_CONTENT,
  SERVICE_SECTORS,
  buildWhatsAppUrl,
} from '../data/companyData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Navbar() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const whatsappHeaderUrl = buildWhatsAppUrl(HERO_CONTENT.whatsappGreeting);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[var(--brand-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[var(--brand-primary)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-accent)] rounded-sm"
        >
          {COMPANY_INFO.name}
        </a>

        {/* Zone 2: 4 Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--brand-slate)]"
        >
          <a
            href="#home"
            className="hover:text-[var(--brand-primary)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Home
          </a>
          <a
            href="#about"
            className="hover:text-[var(--brand-primary)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            About Us
          </a>

          {/* Our Services with dropdown quick links to the 4 core sectors */}
          <div className="relative flex items-center" ref={dropdownRef}>
            <a
              href="#services"
              className="hover:text-[var(--brand-primary)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1"
            >
              Our Services
            </a>
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              aria-label="Toggle core service sectors menu"
              className="ml-1 p-1 rounded hover:bg-slate-100 text-[var(--brand-slate)] hover:text-[var(--brand-primary)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--brand-accent)]"
            >
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div
                role="menu"
                aria-label="Core Business Sectors"
                className="absolute left-0 top-full mt-2 w-72 bg-white border border-[var(--brand-border)] rounded-lg shadow-lg py-2 z-50"
              >
                {SERVICE_SECTORS.map((sector) => (
                  <a
                    key={sector.id}
                    role="menuitem"
                    href={`#${sector.anchorId}`}
                    onClick={() => setServicesOpen(false)}
                    className="block px-4 py-2.5 text-sm text-[var(--brand-slate)] hover:bg-slate-50 hover:text-[var(--brand-primary)] transition-colors"
                  >
                    <span className="font-display font-semibold text-[var(--brand-accent-strong)] mr-2 tabular-nums">
                      {sector.indexNumber}.
                    </span>
                    <span className="font-medium">{sector.title}</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="#contact"
            className="hover:text-[var(--brand-primary)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Primary Action (Chat on WhatsApp) + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappHeaderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[var(--brand-whatsapp)] hover:bg-[var(--brand-whatsapp-hover)] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-whatsapp)]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Chat on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[var(--brand-primary)] hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-[var(--brand-accent)]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[var(--brand-border)] bg-white px-4 py-5 space-y-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            <a
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 text-sm font-medium text-[var(--brand-primary)] rounded-md hover:bg-slate-50"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 text-sm font-medium text-[var(--brand-primary)] rounded-md hover:bg-slate-50"
            >
              About Us
            </a>
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 text-sm font-medium text-[var(--brand-primary)] rounded-md hover:bg-slate-50"
            >
              Our Services
            </a>
            <div className="pl-6 space-y-1 py-1">
              {SERVICE_SECTORS.map((sector) => (
                <a
                  key={sector.id}
                  href={`#${sector.anchorId}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 text-xs font-medium text-[var(--brand-slate)] hover:text-[var(--brand-primary)] rounded-md hover:bg-slate-50"
                >
                  {sector.indexNumber}. {sector.title}
                </a>
              ))}
            </div>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 text-sm font-medium text-[var(--brand-primary)] rounded-md hover:bg-slate-50"
            >
              Contact
            </a>
          </nav>

          <div className="pt-3 border-t border-[var(--brand-border)] flex flex-col gap-2.5">
            <a
              href={whatsappHeaderUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 text-sm font-semibold text-white bg-[var(--brand-whatsapp)] hover:bg-[var(--brand-whatsapp-hover)] rounded-lg transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href={COMPANY_INFO.phoneHref}
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 text-sm font-semibold text-[var(--brand-primary)] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call Us Now</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
