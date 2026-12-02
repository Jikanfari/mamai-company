import { useState, type MouseEvent } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import {
  COMPANY_INFO,
  SERVICE_SECTORS,
  buildWhatsAppUrl,
  buildMailtoUrl,
} from '../data/companyData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FormState {
  name: string;
  contact: string;
  service: string;
  message: string;
}

export function ContactSection() {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    contact: '',
    service: SERVICE_SECTORS[0].title,
    message: '',
  });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<FormState | null>(null);

  function getValidationError(data: FormState): string | null {
    if (!data.name.trim()) {
      return 'Please enter your full name or company name.';
    }
    const trimmedContact = data.contact.trim();
    if (!trimmedContact || trimmedContact.length < 5) {
      return 'Please provide a valid phone number or email address.';
    }
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const looksLikePhone = /[0-9]{6,}/.test(trimmedContact.replace(/[\s\-()+]/g, ''));
    if (!looksLikeEmail && !looksLikePhone) {
      return 'Enter a valid email address or phone number with at least 6 digits.';
    }
    if (!data.message.trim() || data.message.trim().length < 8) {
      return 'Please include a brief description of your enquiry.';
    }
    return null;
  }

  function formatEnquiryMessage(data: FormState): string {
    return [
      `Hello Mamai Universal Services,`,
      ``,
      `New Business Enquiry:`,
      `Name: ${data.name.trim()}`,
      `Contact: ${data.contact.trim()}`,
      `Service of Interest: ${data.service}`,
      `Message: ${data.message.trim()}`,
    ].join('\n');
  }

  const validationError = getValidationError(formData);
  const isFormValid = validationError === null;

  const formattedMessage = formatEnquiryMessage(formData);
  const whatsappDispatchUrl = buildWhatsAppUrl(formattedMessage);
  const emailDispatchUrl = buildMailtoUrl(
    `Enquiry: ${formData.service} — ${formData.name.trim() || 'Client'}`,
    formattedMessage
  );

  function handleDispatchClick(e: MouseEvent<HTMLAnchorElement>) {
    if (validationError) {
      e.preventDefault();
      setErrorMsg(validationError);
      setSubmittedSummary(null);
      return;
    }
    setErrorMsg(null);
    setSubmittedSummary({ ...formData });
  }

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hello Mamai Universal Services, I would like to speak with your team.'
  );

  return (
    <section
      id="contact"
      className="bg-[var(--brand-canvas)] border-b border-[var(--brand-border)] py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-wide text-[var(--brand-accent-strong)] mb-2">
            Contact & Enquiries
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--brand-primary)]">
            Reach Our Operations Desk Directly
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--brand-text-muted)] leading-relaxed">
            Connect by phone, start an immediate WhatsApp chat, or format your project enquiry below for one-click dispatch.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href={COMPANY_INFO.phoneHref}
              className="block rounded-xl border border-[var(--brand-border)] bg-white p-5 hover:border-slate-300 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[var(--brand-surface-subtle)] border border-[var(--brand-border)] flex items-center justify-center shrink-0 text-[var(--brand-primary)]">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--brand-accent-strong)]">
                    Business Phone (Click to Call)
                  </p>
                  <p className="font-display text-lg font-bold text-[var(--brand-primary)] mt-0.5 tabular-nums">
                    {COMPANY_INFO.phoneDisplay}
                  </p>
                  <p className="text-xs text-[var(--brand-text-muted)] mt-1">
                    Direct phone line placeholder — ready for client number
                  </p>
                </div>
              </div>
            </a>

            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl border border-[var(--brand-border)] bg-white p-5 hover:border-slate-300 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0 text-[var(--brand-whatsapp)]">
                  <WhatsAppIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--brand-whatsapp)]">
                    WhatsApp Business Line (Click to Chat)
                  </p>
                  <p className="font-display text-lg font-bold text-[var(--brand-primary)] mt-0.5 tabular-nums">
                    {COMPANY_INFO.whatsappDisplay}
                  </p>
                  <p className="text-xs text-[var(--brand-text-muted)] mt-1">
                    Fastest response for quotations, fabric swatches & bulk orders
                  </p>
                </div>
              </div>
            </a>

            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="block rounded-xl border border-[var(--brand-border)] bg-white p-5 hover:border-slate-300 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[var(--brand-surface-subtle)] border border-[var(--brand-border)] flex items-center justify-center shrink-0 text-[var(--brand-primary)]">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--brand-slate)]">
                    Business Email
                  </p>
                  <p className="font-display text-base font-bold text-[var(--brand-primary)] mt-0.5 break-all">
                    {COMPANY_INFO.email}
                  </p>
                </div>
              </div>
            </a>

            <div className="rounded-xl border border-[var(--brand-border)] bg-white p-5 space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[var(--brand-surface-subtle)] border border-[var(--brand-border)] flex items-center justify-center shrink-0 text-[var(--brand-primary)]">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--brand-slate)]">
                    Physical Store & Office Address
                  </p>
                  <p className="text-sm text-[var(--brand-primary)] font-medium mt-0.5 leading-relaxed">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center gap-3 text-xs text-[var(--brand-text-muted)]">
                <Clock className="w-4 h-4 text-[var(--brand-accent-strong)] shrink-0" aria-hidden="true" />
                <span>{COMPANY_INFO.hours}</span>
              </div>
            </div>

            {/* Social Media Channels */}
            <div className="rounded-xl border border-[var(--brand-border)] bg-white p-5">
              <p className="text-xs font-semibold text-[var(--brand-slate)] mb-3">
                Connect on Social Channels
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {COMPANY_INFO.socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={social.ariaLabel}
                    className="px-3.5 py-2 text-xs font-semibold text-[var(--brand-primary)] bg-[var(--brand-surface-subtle)] hover:bg-slate-200 border border-[var(--brand-border)] rounded-md transition-colors"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Quick Enquiry Form */}
          <div className="lg:col-span-7 rounded-2xl border border-[var(--brand-border)] bg-white p-6 sm:p-8 lg:p-10">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--brand-primary)] mb-2">
              Quick Enquiry Builder
            </h3>
            <p className="text-sm text-[var(--brand-text-muted)] mb-6">
              Complete the fields below and send your formatted enquiry directly to our WhatsApp desk or email inbox in one click.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              noValidate
              className="space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-semibold text-[var(--brand-primary)] mb-1.5"
                  >
                    Your Name / Company
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errorMsg) setErrorMsg(null);
                    }}
                    placeholder="e.g. Ibrahim Musa · Horizon Builders"
                    className="w-full px-3.5 py-2.5 text-sm text-[var(--brand-primary)] bg-[var(--brand-canvas)] border border-[var(--brand-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--brand-accent)] focus:border-transparent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-contact"
                    className="block text-xs font-semibold text-[var(--brand-primary)] mb-1.5"
                  >
                    Phone Number or Email
                  </label>
                  <input
                    id="enquiry-contact"
                    type="text"
                    required
                    value={formData.contact}
                    onChange={(e) => {
                      setFormData({ ...formData, contact: e.target.value });
                      if (errorMsg) setErrorMsg(null);
                    }}
                    placeholder="e.g. +000 123 456 7890 or name@company.com"
                    className="w-full px-3.5 py-2.5 text-sm text-[var(--brand-primary)] bg-[var(--brand-canvas)] border border-[var(--brand-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--brand-accent)] focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-service"
                  className="block text-xs font-semibold text-[var(--brand-primary)] mb-1.5"
                >
                  Service of Interest
                </label>
                <select
                  id="enquiry-service"
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm text-[var(--brand-primary)] bg-[var(--brand-canvas)] border border-[var(--brand-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--brand-accent)] focus:border-transparent"
                >
                  {SERVICE_SECTORS.map((sector) => (
                    <option key={sector.id} value={sector.title}>
                      {sector.indexNumber}. {sector.title}
                    </option>
                  ))}
                  <option value="General Multi-Sector Enquiry">
                    General Multi-Sector Enquiry
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="enquiry-message"
                  className="block text-xs font-semibold text-[var(--brand-primary)] mb-1.5"
                >
                  Enquiry Details
                </label>
                <textarea
                  id="enquiry-message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder="Share product specs, quantities, project location, or textile requirements..."
                  className="w-full px-3.5 py-2.5 text-sm text-[var(--brand-primary)] bg-[var(--brand-canvas)] border border-[var(--brand-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--brand-accent)] focus:border-transparent resize-y"
                />
              </div>

              {/* Validation Error Banner */}
              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Confirmation Summary Banner */}
              {submittedSummary && (
                <div
                  role="status"
                  className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs sm:text-sm space-y-1.5"
                >
                  <div className="flex items-center gap-2 font-semibold text-emerald-800">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Enquiry Formatted & Dispatched</span>
                  </div>
                  <p className="text-emerald-900">
                    Prepared for <span className="font-semibold">{submittedSummary.service}</span> on behalf of{' '}
                    <span className="font-semibold">{submittedSummary.name}</span>.
                  </p>
                </div>
              )}

              {/* One-Click Dispatch Actions (Native links with validation guard) */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={isFormValid ? whatsappDispatchUrl : '#contact'}
                  target={isFormValid ? '_blank' : undefined}
                  rel={isFormValid ? 'noopener noreferrer' : undefined}
                  onClick={handleDispatchClick}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[var(--brand-whatsapp)] hover:bg-[var(--brand-whatsapp-hover)] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Send via WhatsApp</span>
                </a>

                <a
                  href={isFormValid ? emailDispatchUrl : '#contact'}
                  onClick={handleDispatchClick}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[var(--brand-primary)] bg-[var(--brand-surface-subtle)] hover:bg-slate-200 border border-[var(--brand-border)] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Send via Email</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
