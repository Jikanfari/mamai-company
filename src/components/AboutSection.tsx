import { Phone, ArrowUpRight } from 'lucide-react';
import {
  ABOUT_CONTENT,
  HERO_CONTENT,
  buildWhatsAppUrl,
} from '../data/companyData';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export function AboutSection() {
  const whatsappUrl = buildWhatsAppUrl(HERO_CONTENT.whatsappGreeting);

  return (
    <section
      id="about"
      className="bg-[var(--brand-canvas)] border-b border-[var(--brand-border)] py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Company / Team Photograph Frame */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[320px] rounded-xl overflow-hidden border border-[var(--brand-border)] bg-white">
              <SafeImage
                src={ABOUT_CONTENT.image}
                alt={ABOUT_CONTENT.imageAlt}
                className="w-full h-full object-cover"
                fallbackTitle="Company & Team Photograph"
              />
            </div>
            <p className="mt-3 text-xs text-[var(--brand-text-muted)]">
              {ABOUT_CONTENT.imagePlaceholderLabel}
            </p>
          </div>

          {/* Right Column: Corporate Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wide text-[var(--brand-accent-strong)] mb-2">
              About Mamai Universal Services
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--brand-primary)] mb-5">
              {ABOUT_CONTENT.heading}
            </h2>

            <p className="text-base sm:text-lg font-medium text-[var(--brand-slate)] leading-relaxed mb-5">
              {ABOUT_CONTENT.lead}
            </p>

            <div className="space-y-4 text-sm sm:text-base text-[var(--brand-text-muted)] leading-relaxed mb-8">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Key Operational Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-[var(--brand-border)] mb-8">
              {ABOUT_CONTENT.pillars.map((item) => (
                <div key={item.label}>
                  <p className="font-display text-xl font-bold text-[var(--brand-primary)] tabular-nums">
                    {item.value}
                  </p>
                  <p className="text-xs text-[var(--brand-text-muted)] mt-1">{item.label}</p>
                </div>
              ))}
            </div>

            {/* Direct Action Links */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[var(--brand-primary)] hover:bg-[var(--brand-slate)] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Speak With Our Desk</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-semibold text-[var(--brand-primary)] border border-[var(--brand-border)] bg-white hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-[var(--brand-accent-strong)]" aria-hidden="true" />
                <span>Direct Contact Details</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
