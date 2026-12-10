import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
} from 'lucide-react';
import { businessConfig } from '../config/businessConfig';

interface ContactEnquirySectionProps {
  preselectedServiceId: string | null;
  selectionTimestamp: number;
  onClearPreselection: () => void;
}

type ArrangementOption = 'drop-off' | 'collection-enquiry' | 'unsure';
type PreferredContactMethod = 'whatsapp' | 'phone' | 'email';

interface SubmittedEnquiry {
  referenceCode: string;
  submittedAt: string;
  fullName: string;
  phoneNumber: string;
  email: string;
  selectedServiceIds: string[];
  arrangement: ArrangementOption;
  loadDetails: string;
  preferredContact: PreferredContactMethod;
  preferredTime: string;
  notes: string;
}

const STORAGE_KEY = 'soaps_n_suds_recent_enquiries';

const ARRANGEMENT_LABELS: Record<ArrangementOption, string> = {
  'drop-off': 'Drop-off at Hunters Retreat',
  'collection-enquiry': 'Enquire about Collection & Delivery',
  unsure: 'Not sure yet — please advise',
};

const CONTACT_METHOD_LABELS: Record<PreferredContactMethod, string> = {
  whatsapp: 'WhatsApp',
  phone: 'Phone Call',
  email: 'Email',
};

export const ContactEnquirySection: React.FC<ContactEnquirySectionProps> = ({
  preselectedServiceId,
  selectionTimestamp,
  onClearPreselection,
}) => {
  const enabledServices = useMemo(
    () => businessConfig.services.filter((service) => service.enabled),
    []
  );

  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([
    'wash-dry-fold',
  ]);
  const [arrangement, setArrangement] = useState<ArrangementOption>('drop-off');
  const [loadDetails, setLoadDetails] = useState('');
  const [preferredContact, setPreferredContact] =
    useState<PreferredContactMethod>('whatsapp');
  const [preferredTime, setPreferredTime] = useState('Anytime during business hours');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState<SubmittedEnquiry | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [recentEnquiries, setRecentEnquiries] = useState<SubmittedEnquiry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SubmittedEnquiry[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (!preselectedServiceId) return;
    setSubmittedEnquiry(null);
    setSelectedServiceIds((prev) => {
      if (prev.includes(preselectedServiceId)) {
        return prev;
      }
      return [preselectedServiceId, ...prev.filter((id) => id !== preselectedServiceId)];
    });
    setErrors((prev) => {
      const next = { ...prev };
      delete next.services;
      return next;
    });
  }, [preselectedServiceId, selectionTimestamp]);

  const toggleService = (serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
    setErrors((prev) => {
      const next = { ...prev };
      delete next.services;
      return next;
    });
  };

  const activeServiceHint = useMemo(() => {
    const firstSelected = enabledServices.find((s) => selectedServiceIds.includes(s.id));
    return (
      firstSelected?.enquiryPromptHint ||
      'e.g., 2 baskets of everyday clothing, or 1 queen duvet'
    );
  }, [enabledServices, selectedServiceIds]);

  const validateForm = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digitsOnly = phoneNumber.replace(/[^\d+]/g, '');
    if (!digitsOnly || digitsOnly.length < 9) {
      nextErrors.phoneNumber = 'Please enter a valid contact or WhatsApp number.';
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave this field blank.';
    }

    if (selectedServiceIds.length === 0) {
      nextErrors.services = 'Please select at least one service you would like to enquire about.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validateForm()) return;

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const referenceCode = `SNS-2026-${randomDigits}`;

    const entry: SubmittedEnquiry = {
      referenceCode,
      submittedAt: new Date().toLocaleString('en-ZA', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      fullName: fullName.trim(),
      phoneNumber: phoneNumber.trim(),
      email: email.trim(),
      selectedServiceIds: [...selectedServiceIds],
      arrangement,
      loadDetails: loadDetails.trim(),
      preferredContact,
      preferredTime,
      notes: notes.trim(),
    };

    setSubmittedEnquiry(entry);
    setCopiedSummary(false);

    const updatedHistory = [entry, ...recentEnquiries].slice(0, 3);
    setRecentEnquiries(updatedHistory);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
    } catch {
      // Ignore storage quota errors
    }
  };

  const getServiceTitles = (ids: string[]) =>
    ids
      .map((id) => enabledServices.find((s) => s.id === id)?.title)
      .filter(Boolean)
      .join(', ');

  const formatSummaryText = (enquiry: SubmittedEnquiry) => {
    const lines = [
      `SOAPS 'N SUDS — Laundry Enquiry (${enquiry.referenceCode})`,
      `Name: ${enquiry.fullName}`,
      `Phone / WhatsApp: ${enquiry.phoneNumber}`,
      enquiry.email ? `Email: ${enquiry.email}` : null,
      `Services Requested: ${getServiceTitles(enquiry.selectedServiceIds)}`,
      `Arrangement Preference: ${ARRANGEMENT_LABELS[enquiry.arrangement]}`,
      enquiry.loadDetails ? `Estimated Load / Items: ${enquiry.loadDetails}` : null,
      `Preferred Reply Method: ${CONTACT_METHOD_LABELS[enquiry.preferredContact]} (${enquiry.preferredTime})`,
      enquiry.notes ? `Additional Notes: ${enquiry.notes}` : null,
    ].filter(Boolean);

    return lines.join('\n');
  };

  const handleCopySummary = async () => {
    if (!submittedEnquiry) return;
    try {
      await navigator.clipboard.writeText(formatSummaryText(submittedEnquiry));
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleResetForm = () => {
    setSubmittedEnquiry(null);
    setFullName('');
    setPhoneNumber('');
    setEmail('');
    setLoadDetails('');
    setNotes('');
    setErrors({});
    onClearPreselection();
  };

  const { contact, brand } = businessConfig;

  return (
    <section
      id="contact"
      className="py-16 lg:py-24 bg-gradient-to-b from-[#DDF4F5]/55 via-[#E7F7F0]/45 to-[#EFE9FF]/55 border-t border-[#36BFC1]/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Location & Editable Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#28A6A8] mb-2">
                Contact &amp; Enquiries
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#153B52] text-balance">
                SEND A LAUNDRY ENQUIRY
              </h2>
              <p className="mt-3 text-base text-[#303B43] leading-relaxed">
                Tell us which services you need, whether you prefer drop-off or collection
                arrangements, and how you would like us to get back to you.
              </p>
            </div>

            <div className="bg-white/92 backdrop-blur-xs rounded-3xl border border-[#36BFC1]/25 p-6 sm:p-7 space-y-5 shadow-xs">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-[#DDF4F5] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#153B52]" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#153B52]">Location</p>
                  <p className="text-sm text-[#303B43] mt-0.5">{brand.fullLocation}</p>
                  <p className="text-xs text-[#303B43]/75 mt-1">
                    {contact.streetAddress}
                  </p>
                </div>
              </div>

              <div className="h-px bg-[#153B52]/10" />

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-[#E7F7F0] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#153B52]" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#153B52]">
                    Phone &amp; WhatsApp
                  </p>
                  <p className="text-sm text-[#303B43] mt-0.5">{contact.phone}</p>
                  <p className="text-xs text-[#303B43]/75 mt-1">
                    WhatsApp: {contact.whatsapp}
                  </p>
                </div>
              </div>

              <div className="h-px bg-[#153B52]/10" />

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-[#EFE9FF] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#153B52]" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#153B52]">Email</p>
                  <p className="text-sm text-[#303B43] mt-0.5">{contact.email}</p>
                </div>
              </div>

              <div className="h-px bg-[#153B52]/10" />

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-[#FFEFE8] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#153B52]" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#153B52]">
                    Operating Hours
                  </p>
                  <p className="text-sm text-[#303B43] mt-0.5">{contact.operatingHours}</p>
                  <p className="text-xs text-[#303B43]/75 mt-1">{contact.collectionNote}</p>
                </div>
              </div>
            </div>

            {recentEnquiries.length > 0 && (
              <div className="bg-white/92 rounded-3xl border border-[#153B52]/10 p-5 shadow-xs">
                <p className="font-display text-xs font-bold tracking-[0.12em] uppercase text-[#153B52]/75 mb-3">
                  Your Recent Enquiry History
                </p>
                <div className="space-y-3">
                  {recentEnquiries.map((item) => (
                    <div
                      key={item.referenceCode}
                      className="flex items-start justify-between gap-3 text-xs pb-2.5 border-b border-[#153B52]/8 last:border-b-0 last:pb-0"
                    >
                      <div>
                        <p className="font-mono font-semibold text-[#153B52] tabular-nums">
                          {item.referenceCode}
                        </p>
                        <p className="text-[#303B43] mt-0.5">
                          {getServiceTitles(item.selectedServiceIds)}
                        </p>
                      </div>
                      <span className="text-[#303B43]/70 whitespace-nowrap shrink-0">
                        {item.submittedAt}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Special Interactive Laundry Enquiry Form */}
          <div id="enquiry-form" className="lg:col-span-7">
            <div className="bg-white/95 backdrop-blur-xs rounded-3xl border border-[#36BFC1]/30 p-6 sm:p-8 lg:p-10 shadow-sm">
              {submittedEnquiry ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#E7F7F0] flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6 text-[#153B52]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-xs font-semibold text-[#153B52] tabular-nums">
                        Reference {submittedEnquiry.referenceCode} · {submittedEnquiry.submittedAt}
                      </p>
                      <h3 className="font-display text-2xl font-bold text-[#153B52] mt-1">
                        Thank You, {submittedEnquiry.fullName}
                      </h3>
                      <p className="text-sm sm:text-base text-[#303B43] mt-1.5 leading-relaxed">
                        Your laundry enquiry summary is ready. Keep this reference code for
                        confirming service availability, pricing, and drop-off or collection
                        arrangements with SOAPS &rsquo;N SUDS.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#DDF4F5]/45 border border-[#153B52]/10 p-5 space-y-3 text-sm">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <p className="text-xs font-semibold text-[#303B43]/75">Contact Number</p>
                        <p className="font-medium text-[#153B52] mt-0.5">
                          {submittedEnquiry.phoneNumber}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#303B43]/75">
                          Preferred Reply Method
                        </p>
                        <p className="font-medium text-[#153B52] mt-0.5">
                          {CONTACT_METHOD_LABELS[submittedEnquiry.preferredContact]} ·{' '}
                          {submittedEnquiry.preferredTime}
                        </p>
                      </div>
                    </div>

                    <div className="h-px bg-[#153B52]/10" />

                    <div>
                      <p className="text-xs font-semibold text-[#303B43]/75">
                        Selected Services
                      </p>
                      <p className="font-medium text-[#153B52] mt-0.5">
                        {getServiceTitles(submittedEnquiry.selectedServiceIds)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-[#303B43]/75">
                        Arrangement Preference
                      </p>
                      <p className="font-medium text-[#153B52] mt-0.5">
                        {ARRANGEMENT_LABELS[submittedEnquiry.arrangement]}
                      </p>
                    </div>

                    {submittedEnquiry.loadDetails && (
                      <div>
                        <p className="text-xs font-semibold text-[#303B43]/75">
                          Load / Item Details
                        </p>
                        <p className="text-[#303B43] mt-0.5">{submittedEnquiry.loadDetails}</p>
                      </div>
                    )}

                    {submittedEnquiry.notes && (
                      <div>
                        <p className="text-xs font-semibold text-[#303B43]/75">
                          Additional Notes
                        </p>
                        <p className="text-[#303B43] mt-0.5">{submittedEnquiry.notes}</p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold tracking-wide uppercase bg-gradient-to-r from-[#36BFC1] to-[#6CE1DF] text-[#153B52] rounded-2xl hover:from-[#2AA8AA] hover:to-[#36BFC1] transition-all duration-150 whitespace-nowrap cursor-pointer"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>Enquiry Summary Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>Copy Enquiry Message</span>
                        </>
                      )}
                    </button>

                    {contact.emailConfigured && (
                      <a
                        href={`mailto:${contact.email}?subject=${encodeURIComponent(
                          `Laundry Enquiry (${submittedEnquiry.referenceCode})`
                        )}&body=${encodeURIComponent(formatSummaryText(submittedEnquiry))}`}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold tracking-wide uppercase bg-[#153B52] text-white rounded-2xl hover:bg-[#153B52]/90 transition-colors duration-150 whitespace-nowrap"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold tracking-wide uppercase bg-white text-[#153B52] border border-[#153B52]/20 rounded-2xl hover:bg-[#EFE9FF]/60 transition-colors duration-150 whitespace-nowrap cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Submit Another Enquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="pb-4 border-b border-[#153B52]/10">
                    <h3 className="font-display text-2xl font-bold text-[#153B52]">
                      Laundry Service Enquiry Form
                    </h3>
                    <p className="text-sm text-[#303B43] mt-1">
                      Select one or more services below and share how we can assist you.
                    </p>
                  </div>

                  {/* Pre-selected Service Feedback Banner */}
                  {preselectedServiceId && (
                    <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#E7F7F0] border border-[#36BFC1]/30 px-4 py-3 text-xs sm:text-sm text-[#153B52]">
                      <span>
                        Selected from services:{' '}
                        <strong className="font-semibold">
                          {enabledServices.find((s) => s.id === preselectedServiceId)?.title}
                        </strong>
                      </span>
                      <button
                        type="button"
                        onClick={onClearPreselection}
                        className="text-xs font-semibold underline underline-offset-2 hover:text-[#303B43] whitespace-nowrap cursor-pointer"
                      >
                        Dismiss
                      </button>
                    </div>
                  )}

                  {/* Service Multi-Selector */}
                  <div>
                    <label className="block font-display text-sm font-bold text-[#153B52] mb-2.5">
                      Which laundry service(s) are you enquiring about?
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {enabledServices.map((service) => {
                        const isChecked = selectedServiceIds.includes(service.id);
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => toggleService(service.id)}
                            aria-pressed={isChecked}
                            className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl border text-left text-sm transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36BFC1] ${
                              isChecked
                                ? 'bg-[#DDF4F5] border-[#36BFC1] text-[#153B52] font-semibold'
                                : 'bg-[#F4F7F8]/80 border-[#153B52]/12 text-[#303B43] hover:bg-[#E7F7F0]/60'
                            }`}
                          >
                            <span className="truncate">
                              <span className="font-mono text-xs mr-1.5 opacity-70">
                                {service.code}.
                              </span>
                              {service.title}
                            </span>
                            <span
                              className={`w-5 h-5 rounded-lg flex items-center justify-center shrink-0 border ${
                                isChecked
                                  ? 'bg-[#153B52] border-[#153B52] text-white'
                                  : 'bg-white border-[#153B52]/20'
                              }`}
                            >
                              {isChecked && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.services && (
                      <p className="mt-2 text-xs font-medium text-red-700" role="alert">
                        {errors.services}
                      </p>
                    )}
                  </div>

                  {/* Customer Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enquiry-full-name"
                        className="block font-display text-sm font-bold text-[#153B52] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="enquiry-full-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) {
                            setErrors((prev) => ({ ...prev, fullName: '' }));
                          }
                        }}
                        placeholder="Your name"
                        className="w-full px-4 py-2.5 rounded-2xl border border-[#153B52]/15 bg-white text-sm text-[#153B52] placeholder:text-[#303B43]/50 focus:outline-none focus:border-[#36BFC1] focus:ring-2 focus:ring-[#36BFC1]/25"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block font-display text-sm font-bold text-[#153B52] mb-1.5"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        required
                        value={phoneNumber}
                        onChange={(e) => {
                          setPhoneNumber(e.target.value);
                          if (errors.phoneNumber) {
                            setErrors((prev) => ({ ...prev, phoneNumber: '' }));
                          }
                        }}
                        placeholder="e.g. 082 000 0000"
                        className="w-full px-4 py-2.5 rounded-2xl border border-[#153B52]/15 bg-white text-sm text-[#153B52] placeholder:text-[#303B43]/50 focus:outline-none focus:border-[#36BFC1] focus:ring-2 focus:ring-[#36BFC1]/25"
                      />
                      {errors.phoneNumber && (
                        <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                          {errors.phoneNumber}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block font-display text-sm font-bold text-[#153B52] mb-1.5"
                      >
                        Email Address (Optional)
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) {
                            setErrors((prev) => ({ ...prev, email: '' }));
                          }
                        }}
                        placeholder="you@example.com"
                        className="w-full px-4 py-2.5 rounded-2xl border border-[#153B52]/15 bg-white text-sm text-[#153B52] placeholder:text-[#303B43]/50 focus:outline-none focus:border-[#36BFC1] focus:ring-2 focus:ring-[#36BFC1]/25"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-red-700" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-arrangement"
                        className="block font-display text-sm font-bold text-[#153B52] mb-1.5"
                      >
                        Drop-Off or Collection Preference
                      </label>
                      <select
                        id="enquiry-arrangement"
                        value={arrangement}
                        onChange={(e) => setArrangement(e.target.value as ArrangementOption)}
                        className="w-full px-4 py-2.5 rounded-2xl border border-[#153B52]/15 bg-white text-sm text-[#153B52] focus:outline-none focus:border-[#36BFC1] focus:ring-2 focus:ring-[#36BFC1]/25"
                      >
                        <option value="drop-off">Drop-off at Hunters Retreat</option>
                        <option value="collection-enquiry">
                          Enquire about Collection &amp; Delivery
                        </option>
                        <option value="unsure">Not sure yet — please advise</option>
                      </select>
                    </div>
                  </div>

                  {/* Estimated Load & Preferred Contact */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enquiry-load"
                        className="block font-display text-sm font-bold text-[#153B52] mb-1.5"
                      >
                        Estimated Load or Items
                      </label>
                      <input
                        id="enquiry-load"
                        type="text"
                        value={loadDetails}
                        onChange={(e) => setLoadDetails(e.target.value)}
                        placeholder={activeServiceHint}
                        className="w-full px-4 py-2.5 rounded-2xl border border-[#153B52]/15 bg-white text-sm text-[#153B52] placeholder:text-[#303B43]/50 focus:outline-none focus:border-[#36BFC1] focus:ring-2 focus:ring-[#36BFC1]/25"
                      />
                    </div>

                    <div>
                      <label className="block font-display text-sm font-bold text-[#153B52] mb-1.5">
                        Preferred Reply Method
                      </label>
                      <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#DDF4F5]/45 rounded-2xl border border-[#36BFC1]/20">
                        {(['whatsapp', 'phone', 'email'] as PreferredContactMethod[]).map(
                          (method) => (
                            <button
                              key={method}
                              type="button"
                              onClick={() => setPreferredContact(method)}
                              className={`py-2 px-2 text-xs font-semibold rounded-xl transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                                preferredContact === method
                                  ? 'bg-[#153B52] text-white'
                                  : 'text-[#153B52] hover:bg-white/80'
                              }`}
                            >
                              {CONTACT_METHOD_LABELS[method]}
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-time"
                      className="block font-display text-sm font-bold text-[#153B52] mb-1.5"
                    >
                      Best Time to Reach You
                    </label>
                    <select
                      id="enquiry-time"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-2xl border border-[#153B52]/15 bg-white text-sm text-[#153B52] focus:outline-none focus:border-[#36BFC1] focus:ring-2 focus:ring-[#36BFC1]/25"
                    >
                      <option value="Anytime during business hours">
                        Anytime during business hours
                      </option>
                      <option value="Morning (08:00 – 12:00)">Morning (08:00 – 12:00)</option>
                      <option value="Afternoon (12:00 – 17:00)">Afternoon (12:00 – 17:00)</option>
                      <option value="Weekend enquiry">Weekend enquiry</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-notes"
                      className="block font-display text-sm font-bold text-[#153B52] mb-1.5"
                    >
                      Additional Details or Questions
                    </label>
                    <textarea
                      id="enquiry-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share any questions about pricing, fabric care, suburb collection, or recurring laundry needs..."
                      className="w-full px-4 py-2.5 rounded-2xl border border-[#153B52]/15 bg-white text-sm text-[#153B52] placeholder:text-[#303B43]/50 focus:outline-none focus:border-[#36BFC1] focus:ring-2 focus:ring-[#36BFC1]/25 resize-y"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-[#303B43]/80">
                      Pricing and availability are confirmed directly with the business.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold tracking-wide uppercase bg-gradient-to-r from-[#36BFC1] to-[#6CE1DF] text-[#153B52] rounded-2xl hover:from-[#2AA8AA] hover:to-[#36BFC1] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153B52]"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Send Laundry Enquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
