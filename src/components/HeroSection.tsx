import { ArrowRight, Phone } from 'lucide-react';
import {
  COMPANY_INFO,
  HERO_CONTENT,
  SERVICE_SECTORS,
  TRUST_PILLARS,
  buildWhatsAppUrl,
} from '../data/companyData';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export function HeroSection() {
  const whatsappUrl = buildWhatsAppUrl(HERO_CONTENT.whatsappGreeting);

  return (
    <section id="home" className="relative bg-[var(--brand-primary)] text-white overflow-hidden">
      {/* Main Hero Banner */}
      <div className="relative">
        <div className="absolute inset-0">
          <SafeImage
            src={HERO_CONTENT.heroImage}
            alt={HERO_CONTENT.heroImageAlt}
            className="w-full h-full object-cover opacity-50"
            fallbackTitle={COMPANY_INFO.name}
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/95 via-[#0F172A]/85 to-[#0F172A]/50"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-amber-400 mb-4">
              {HERO_CONTENT.eyebrow}
            </p>

            <h1 className="font-display text-[clamp(2.15rem,4vw,3.5rem)] font-bold tracking-tight leading-[1.12] text-white mb-6">
              {HERO_CONTENT.headline}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mb-9">
              {HERO_CONTENT.subheadline}
            </p>

            {/* Primary Call-To-Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[var(--brand-whatsapp)] hover:bg-[var(--brand-whatsapp-hover)] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Message on WhatsApp</span>
              </a>

              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[var(--brand-primary)] bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call Us Now</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Core Sectors Quick-Grid (4 Cards with Direct Anchor Links) */}
      <div className="relative bg-[var(--brand-canvas)] border-b border-[var(--brand-border)] text-[var(--brand-text-main)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[var(--brand-accent-strong)] mb-1.5">
                Core Operating Divisions
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--brand-primary)]">
                Four Integrated Business Sectors
              </h2>
            </div>
            <a
              href="#services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-primary)] hover:text-[var(--brand-accent-strong)] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore detailed services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICE_SECTORS.map((sector) => (
              <a
                key={sector.id}
                href={`#${sector.anchorId}`}
                className="group bg-white border border-[var(--brand-border)] rounded-xl p-6 flex flex-col justify-between hover:border-slate-300 hover:shadow-sm transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[var(--brand-accent)]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-[var(--brand-accent-strong)] mb-3 tabular-nums">
                    <span>Sector {sector.indexNumber}</span>
                    {sector.id === 'textiles-clothing' && (
                      <span className="text-[var(--brand-primary)]">Featured Division</span>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[var(--brand-primary)] mb-2 group-hover:text-[var(--brand-accent-strong)] transition-colors">
                    {sector.title}
                  </h3>
                  <p className="text-sm text-[var(--brand-text-muted)] leading-relaxed">
                    {sector.shortSummary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[var(--brand-primary)]">
                  <span>View sector details</span>
                  <ArrowRight
                    className="w-4 h-4 text-[var(--brand-slate)] group-hover:translate-x-1 group-hover:text-[var(--brand-accent-strong)] transition-transform duration-150"
                    aria-hidden="true"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Us / Trust Strip */}
      <div className="bg-white border-b border-[var(--brand-border)] text-[var(--brand-text-main)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TRUST_PILLARS.map((pillar) => (
              <div key={pillar.index} className="space-y-2">
                <p className="font-display text-xs font-semibold text-[var(--brand-accent-strong)] tabular-nums">
                  {pillar.index}.
                </p>
                <h3 className="font-display text-base font-bold text-[var(--brand-primary)]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[var(--brand-text-muted)] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
