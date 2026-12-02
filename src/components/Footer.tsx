import { Phone, Mail, MapPin } from 'lucide-react';
import {
  COMPANY_INFO,
  HERO_CONTENT,
  SERVICE_SECTORS,
  buildWhatsAppUrl,
} from '../data/companyData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(HERO_CONTENT.whatsappGreeting);

  return (
    <footer className="bg-[var(--brand-primary)] text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Logo Placeholder & Tagline */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" className="inline-flex items-center gap-3 group">
              {/* Geometric Company Logo Placeholder */}
              <span
                className="w-10 h-10 rounded-lg bg-[var(--brand-primary-light)] border border-slate-700 flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-5 h-5 text-amber-400"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M3 20V8l9-5 9 5v12" />
                  <path d="M8 20v-7l4-2 4 2v7" />
                </svg>
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                {COMPANY_INFO.name}
              </span>
            </a>

            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {COMPANY_INFO.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {COMPANY_INFO.socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.ariaLabel}
                  className="px-3 py-1.5 text-xs font-medium text-slate-200 bg-[var(--brand-primary-light)] border border-slate-700 hover:border-slate-500 rounded-md transition-colors"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-semibold tracking-wide text-amber-400 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Four Core Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-wide text-amber-400 mb-4">
              Core Sectors
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICE_SECTORS.map((sector) => (
                <li key={sector.id}>
                  <a
                    href={`#${sector.anchorId}`}
                    className="hover:text-white transition-colors"
                  >
                    {sector.indexNumber}. {sector.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Details */}
          <div className="lg:col-span-3 space-y-3 text-sm">
            <h3 className="font-display text-xs font-semibold tracking-wide text-amber-400 mb-4">
              Direct Contact
            </h3>
            <a
              href={COMPANY_INFO.phoneHref}
              className="flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
            >
              <WhatsAppIcon className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>WhatsApp: {COMPANY_INFO.whatsappDisplay}</span>
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="flex items-center gap-2.5 hover:text-white transition-colors break-all"
            >
              <Mail className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
              <span>{COMPANY_INFO.email}</span>
            </a>
            <div className="flex items-start gap-2.5 text-slate-400 pt-1">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span className="text-xs leading-relaxed">{COMPANY_INFO.address}</span>
            </div>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {COMPANY_INFO.copyrightYear} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>Import & Export · Construction · Building Materials · Textiles & Clothing</p>
        </div>
      </div>
    </footer>
  );
}
