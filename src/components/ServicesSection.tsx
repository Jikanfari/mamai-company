import { useState, useEffect } from 'react';
import { Check, MapPin, Clock, Package } from 'lucide-react';
import {
  SERVICE_SECTORS,
  MATERIAL_CATEGORIES,
  WAREHOUSE_LOCATIONS,
  TEXTILE_SUBSECTIONS,
  buildWhatsAppUrl,
  type ServiceId,
} from '../data/companyData';
import { OperationSlider } from './OperationSlider';
import { WhatsAppIcon } from './WhatsAppIcon';

type FilterState = 'all' | ServiceId;

export function ServicesSection() {
  const [activeFilter, setActiveFilter] = useState<FilterState>('all');

  // Ensure anchor navigation from header or quick-grid always displays the target sector
  useEffect(() => {
    function handleHashChange() {
      const hash = window.location.hash.replace('#', '');
      const matched = SERVICE_SECTORS.find((s) => s.anchorId === hash);
      if (matched) {
        setActiveFilter('all');
      }
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const visibleSectors =
    activeFilter === 'all'
      ? SERVICE_SECTORS
      : SERVICE_SECTORS.filter((sector) => sector.id === activeFilter);

  return (
    <section id="services" className="bg-white border-b border-[var(--brand-border)] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header & Interactive Division Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[var(--brand-border)]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[var(--brand-accent-strong)] mb-2">
              Our Services
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--brand-primary)]">
              Specialized Capabilities Across Four Core Industries
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--brand-text-muted)] leading-relaxed">
              Select a specific division below to focus your view, or browse active operations across all four sectors and start a direct WhatsApp consultation.
            </p>
          </div>

          {/* Interactive Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter service divisions"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[var(--brand-surface-subtle)] border border-[var(--brand-border)] rounded-lg self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeFilter === 'all'
                  ? 'bg-white text-[var(--brand-primary)] shadow-sm'
                  : 'text-[var(--brand-slate)] hover:text-[var(--brand-primary)]'
              }`}
            >
              All Divisions
            </button>
            {SERVICE_SECTORS.map((sector) => (
              <button
                key={sector.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === sector.id}
                onClick={() => setActiveFilter(sector.id)}
                className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeFilter === sector.id
                    ? 'bg-white text-[var(--brand-primary)] shadow-sm'
                    : 'text-[var(--brand-slate)] hover:text-[var(--brand-primary)]'
                }`}
              >
                {sector.indexNumber}. {sector.shortTitle}
              </button>
            ))}
          </div>
        </div>

        {/* Service Divisions Stack */}
        <div className="mt-14 space-y-16 sm:space-y-20">
          {visibleSectors.map((sector) => {
            const whatsappUrl = buildWhatsAppUrl(sector.whatsappPrefill);
            const isFeaturedTextiles = sector.id === 'textiles-clothing';
            const isMaterials = sector.id === 'building-materials';

            // Prominent Featured Visual Treatment for Sector 04: Textiles and Clothing
            if (isFeaturedTextiles) {
              return (
                <article
                  key={sector.id}
                  id={sector.anchorId}
                  className="rounded-2xl bg-[var(--brand-primary)] text-white p-6 sm:p-10 lg:p-12 border border-slate-800"
                >
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-800">
                    <div className="max-w-2xl">
                      <div className="flex items-center gap-3 text-xs font-semibold text-amber-400 mb-3 tabular-nums">
                        <span>{sector.indexNumber}.</span>
                        <span aria-hidden="true">·</span>
                        <span>Featured Division</span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                        {sector.title}
                      </h3>
                      <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed">
                        {sector.detailedDescription}
                      </p>
                    </div>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold text-[var(--brand-primary)] bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>Discuss This Service on WhatsApp</span>
                    </a>
                  </div>

                  {/* Live Operations Sliding Gallery for Textiles & Clothing */}
                  <div className="mt-8">
                    <OperationSlider
                      slides={sector.slides}
                      sectorTitle={sector.title}
                      aspectClass="aspect-[16/9] max-h-[480px]"
                      dark
                    />
                  </div>

                  {/* 4 Organized Textile Subsections */}
                  <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {TEXTILE_SUBSECTIONS.map((sub, subIdx) => (
                      <div
                        key={sub.title}
                        className="rounded-xl bg-[var(--brand-primary-light)] border border-slate-700/80 p-5 flex flex-col justify-between"
                      >
                        <div>
                          <p className="font-display text-xs font-semibold text-amber-400 mb-2 tabular-nums">
                            0{subIdx + 1}.
                          </p>
                          <h4 className="font-display text-lg font-bold text-white mb-2">
                            {sub.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                            {sub.summary}
                          </p>
                        </div>

                        <ul className="space-y-1.5 pt-3 border-t border-slate-700/70">
                          {sub.examples.map((example) => (
                            <li
                              key={example}
                              className="flex items-start gap-2 text-xs text-slate-200"
                            >
                              <Check
                                className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{example}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </article>
              );
            }

            // Structured Editorial Layout with Live Operations Photo Slider for Sectors 01, 02, and 03
            return (
              <article
                key={sector.id}
                id={sector.anchorId}
                className="pt-4 border-t border-[var(--brand-border)] first:border-t-0 first:pt-0"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Sliding Operations Photo Column */}
                  <div
                    className={`lg:col-span-6 ${
                      sector.indexNumber === '02' ? 'lg:order-2' : ''
                    }`}
                  >
                    <OperationSlider
                      slides={sector.slides}
                      sectorTitle={sector.title}
                      aspectClass="aspect-[4/3]"
                    />
                  </div>

                  {/* Narrative & Capabilities Column */}
                  <div
                    className={`lg:col-span-6 flex flex-col justify-center ${
                      sector.indexNumber === '02' ? 'lg:order-1' : ''
                    }`}
                  >
                    <p className="font-display text-xs font-semibold text-[var(--brand-accent-strong)] mb-2 tabular-nums">
                      {sector.indexNumber}. Core Service Division
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--brand-primary)] mb-4">
                      {sector.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[var(--brand-text-muted)] leading-relaxed mb-6">
                      {sector.detailedDescription}
                    </p>

                    <ul className="space-y-3 mb-8">
                      {sector.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-[var(--brand-slate)]"
                        >
                          <Check
                            className="w-4 h-4 text-[var(--brand-accent-strong)] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 px-5 py-3 text-sm font-semibold text-white bg-[var(--brand-whatsapp)] hover:bg-[var(--brand-whatsapp-hover)] rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <WhatsAppIcon className="w-4 h-4 shrink-0" />
                        <span>Discuss This Service on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Modular Material Categories & Store/Warehouse Placeholders for Sector 03 */}
                {isMaterials && (
                  <div className="mt-10 pt-8 border-t border-[var(--brand-border)] space-y-8">
                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                        <h4 className="font-display text-lg font-bold text-[var(--brand-primary)]">
                          Modular Material Categories & Product Groups
                        </h4>
                        <span className="text-xs text-[var(--brand-text-muted)]">
                          Structured for client SKU & catalog updates
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {MATERIAL_CATEGORIES.map((category) => (
                          <div
                            key={category.title}
                            className="rounded-xl border border-[var(--brand-border)] bg-[var(--brand-canvas)] p-5 flex flex-col justify-between"
                          >
                            <div>
                              <div className="flex items-center gap-2 text-[var(--brand-primary)] font-display font-bold text-sm mb-3">
                                <Package
                                  className="w-4 h-4 text-[var(--brand-accent-strong)] shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{category.title}</span>
                              </div>
                              <ul className="space-y-1.5 mb-4">
                                {category.items.map((item) => (
                                  <li
                                    key={item}
                                    className="text-xs sm:text-sm text-[var(--brand-slate)]"
                                  >
                                    · {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <p className="text-[11px] text-[var(--brand-text-muted)] pt-3 border-t border-slate-200">
                              {category.note}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Store & Warehouse Locations Placeholder */}
                    <div>
                      <h4 className="font-display text-lg font-bold text-[var(--brand-primary)] mb-4">
                        Store & Warehouse Locations
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {WAREHOUSE_LOCATIONS.map((loc) => (
                          <div
                            key={loc.name}
                            className="rounded-xl border border-[var(--brand-border)] bg-white p-5 space-y-2"
                          >
                            <p className="font-display text-sm font-bold text-[var(--brand-primary)]">
                              {loc.name}
                            </p>
                            <div className="flex items-start gap-2 text-xs sm:text-sm text-[var(--brand-slate)]">
                              <MapPin
                                className="w-4 h-4 text-[var(--brand-accent-strong)] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{loc.addressPlaceholder}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-[var(--brand-text-muted)]">
                              <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{loc.hours}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
