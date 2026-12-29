import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Trash2,
  X,
} from 'lucide-react';
import {
  INQUIRY_TYPES,
  PROFILE,
  TIMELINE_OPTIONS,
  type InquiryType,
  type SavedInquiry,
} from '../data/portfolioData';

const STORAGE_KEY = 'afzal_portfolio_inquiries_v1';

interface InquirySectionProps {
  preselectedType: InquiryType | null;
  referenceCaseStudy: string | null;
  onClearContext: () => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function generateReferenceId(): string {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `INQ-${randomPart}`;
}

function formatMailtoUrl(inquiry: SavedInquiry): string {
  const subject = `${inquiry.type} — ${inquiry.name}${
    inquiry.referenceCaseStudy ? ` (Re: ${inquiry.referenceCaseStudy})` : ''
  }`;
  const bodyLines = [
    `Reference: ${inquiry.id}`,
    `Inquiry Type: ${inquiry.type}`,
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    inquiry.organization ? `Organization: ${inquiry.organization}` : null,
    `Timeline: ${inquiry.timeline}`,
    inquiry.referenceCaseStudy ? `Related Case Study: ${inquiry.referenceCaseStudy}` : null,
    '',
    'Message:',
    inquiry.message,
  ].filter(Boolean);

  return `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}

function formatBriefText(inquiry: SavedInquiry): string {
  return [
    `Inquiry Reference: ${inquiry.id}`,
    `Submitted: ${new Date(inquiry.submittedAt).toLocaleString()}`,
    `Type: ${inquiry.type}`,
    `From: ${inquiry.name} <${inquiry.email}>`,
    inquiry.organization ? `Organization: ${inquiry.organization}` : null,
    `Timeline: ${inquiry.timeline}`,
    inquiry.referenceCaseStudy ? `Related Case Study: ${inquiry.referenceCaseStudy}` : null,
    '',
    inquiry.message,
  ]
    .filter(Boolean)
    .join('\n');
}

export function InquirySection({
  preselectedType,
  referenceCaseStudy,
  onClearContext,
}: InquirySectionProps) {
  const [type, setType] = useState<InquiryType>('Full-Time Role');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [latestReceipt, setLatestReceipt] = useState<SavedInquiry | null>(null);
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [briefCopied, setBriefCopied] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedInquiry[];
        if (Array.isArray(parsed)) {
          setSavedInquiries(parsed);
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    if (preselectedType) {
      setType(preselectedType);
      setLatestReceipt(null);
    }
    if (referenceCaseStudy) {
      setLatestReceipt(null);
    }
  }, [preselectedType, referenceCaseStudy]);

  const persistInquiries = (next: SavedInquiry[]) => {
    setSavedInquiries(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      setEmailCopied(false);
    }
  };

  const handleCopyBrief = async (inquiry: SavedInquiry) => {
    try {
      await navigator.clipboard.writeText(formatBriefText(inquiry));
      setBriefCopied(true);
      window.setTimeout(() => setBriefCopied(false), 2200);
    } catch {
      setBriefCopied(false);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 16) {
      nextErrors.message = 'Please share a short note about the role or project (16+ characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const inquiry: SavedInquiry = {
      id: generateReferenceId(),
      submittedAt: new Date().toISOString(),
      type,
      name: name.trim(),
      email: email.trim(),
      organization: organization.trim(),
      timeline,
      referenceCaseStudy,
      message: message.trim(),
    };

    const nextHistory = [inquiry, ...savedInquiries].slice(0, 10);
    persistInquiries(nextHistory);
    setLatestReceipt(inquiry);
    setErrors({});
    setName('');
    setEmail('');
    setOrganization('');
    setMessage('');
    onClearContext();
  };

  const handleDeleteSaved = (id: string) => {
    persistInquiries(savedInquiries.filter((entry) => entry.id !== id));
  };

  return (
    <section
      id="inquire"
      aria-labelledby="inquiry-heading"
      className="bg-[#ECEEF2] border-t border-[#DFE3EA] py-20 md:py-26 scroll-mt-16"
    >
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        {/* Two-Tone Studio Card */}
        <div className="rounded-2xl overflow-hidden border border-[#D4D9E2] shadow-[0_24px_60px_-30px_rgba(17,21,28,0.18)] grid grid-cols-1 lg:grid-cols-12 bg-white">
          {/* Left deep graphite info panel */}
          <div className="lg:col-span-5 bg-[#11151C] text-[#F8FAFC] p-8 sm:p-10 md:p-12 flex flex-col justify-between gap-10">
            <div className="space-y-5">
              <p className="font-mono text-[12px] text-[#93C5FD]">Contact & Hiring</p>
              <h2
                id="inquiry-heading"
                className="font-display text-[clamp(1.85rem,3vw,2.5rem)] font-semibold tracking-[-0.03em] leading-[1.1] text-white text-balance"
              >
                Start a conversation about your next role or build.
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#A8B3C5] max-w-[38ch]">
                Whether you are hiring a full-stack developer, shipping a web app, or exploring an
                applied AI prototype, share a quick note. Typical replies arrive within 24 hours.
              </p>
            </div>

            <div className="pt-8 border-t border-[#242C3B] space-y-6">
              <div>
                <span className="block font-mono text-[11px] text-[#8E9AB0] mb-2">
                  Direct Email
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-[15px] font-medium text-white hover:text-[#93C5FD] transition-colors break-all"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[12px] font-medium text-[#CBD5E1] bg-[#1B2230] border border-[#2C3649] rounded-md hover:border-[#60A5FA] transition-colors cursor-pointer"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#93C5FD]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <span className="block font-mono text-[11px] text-[#8E9AB0] mb-1.5">
                    Location
                  </span>
                  <p className="text-[14px] text-white">{PROFILE.location}</p>
                  <p className="text-[12px] text-[#8E9AB0] mt-0.5 tabular-nums-lining">
                    {PROFILE.timezone}
                  </p>
                </div>

                <div>
                  <span className="block font-mono text-[11px] text-[#8E9AB0] mb-1.5">
                    Profiles
                  </span>
                  <div className="flex flex-col gap-1.5 text-[14px]">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-white hover:text-[#93C5FD] transition-colors w-fit"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-white hover:text-[#93C5FD] transition-colors w-fit"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {savedInquiries.length > 0 && (
                <div className="pt-5 border-t border-[#242C3B]">
                  <button
                    type="button"
                    onClick={() => setShowHistory((prev) => !prev)}
                    className="text-[13px] font-medium text-[#93C5FD] hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
                  >
                    {showHistory
                      ? 'Hide saved receipts on this device'
                      : `View saved receipts (${savedInquiries.length})`}
                  </button>

                  {showHistory && (
                    <div className="mt-4 space-y-3">
                      {savedInquiries.map((entry) => (
                        <div
                          key={entry.id}
                          className="p-3.5 rounded-lg bg-[#181E28] border border-[#283244] text-[12px]"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="font-mono text-[#93C5FD] tabular-nums-lining">
                                {entry.id}
                              </span>
                              <span className="mx-1.5 text-[#526077]" aria-hidden="true">
                                ·
                              </span>
                              <span className="text-white font-medium">{entry.type}</span>
                              <p className="text-[#94A3B8] mt-0.5">{entry.name}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleDeleteSaved(entry.id)}
                              aria-label={`Remove saved inquiry ${entry.id}`}
                              className="p-1 text-[#8E9AB0] hover:text-white cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right crisp white inquiry form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 md:p-12">
            {latestReceipt ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5 text-[#1E40AF]" />
                  </div>
                  <div>
                    <p className="font-mono text-[12px] text-[#1E40AF] tabular-nums-lining">
                      Receipt {latestReceipt.id}
                    </p>
                    <h3 className="font-display text-[24px] font-semibold text-[#11151C] mt-1">
                      Inquiry brief ready to send
                    </h3>
                    <p className="text-[14px] leading-[1.65] text-[#4A5363] mt-2">
                      Saved locally on this device. Send the formatted brief directly to{' '}
                      {PROFILE.email} via your email app or copy it to your clipboard.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-[#F6F7F9] border border-[#DFE3EA] p-5 space-y-3 text-[14px]">
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-[#4A5363] pb-3 border-b border-[#DFE3EA]">
                    <span>
                      <strong className="text-[#11151C] font-semibold">Type:</strong>{' '}
                      {latestReceipt.type}
                    </span>
                    <span>
                      <strong className="text-[#11151C] font-semibold">Timeline:</strong>{' '}
                      {latestReceipt.timeline}
                    </span>
                    {latestReceipt.referenceCaseStudy && (
                      <span>
                        <strong className="text-[#11151C] font-semibold">Case Study:</strong>{' '}
                        {latestReceipt.referenceCaseStudy}
                      </span>
                    )}
                  </div>
                  <p className="text-[#11151C] leading-relaxed whitespace-pre-wrap">
                    {latestReceipt.message}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={formatMailtoUrl(latestReceipt)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-[14px] font-semibold text-white bg-[#1E40AF] rounded-lg hover:bg-[#1D4ED8] transition-colors whitespace-nowrap min-h-[44px]"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Open in Email App</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopyBrief(latestReceipt)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-[14px] font-medium text-[#11151C] bg-[#F6F7F9] border border-[#DFE3EA] rounded-lg hover:border-[#11151C] transition-colors whitespace-nowrap cursor-pointer min-h-[44px]"
                  >
                    {briefCopied ? (
                      <>
                        <Check className="w-4 h-4 text-[#1E40AF]" />
                        <span>Brief Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Brief</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setLatestReceipt(null)}
                    className="px-4 py-3 text-[14px] font-medium text-[#4A5363] hover:text-[#11151C] transition-colors cursor-pointer min-h-[44px]"
                  >
                    New inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {referenceCaseStudy && (
                  <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-[13px] text-[#1E3A8A]">
                    <span>
                      Referencing case study:{' '}
                      <strong className="font-semibold text-[#11151C]">{referenceCaseStudy}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={onClearContext}
                      aria-label="Clear referenced case study"
                      className="p-1 text-[#4A5363] hover:text-[#11151C] cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <div>
                  <label className="block text-[13px] font-semibold text-[#11151C] mb-2.5">
                    What are you reaching out about?
                  </label>
                  <div
                    role="radiogroup"
                    aria-label="Inquiry type"
                    className="grid grid-cols-1 sm:grid-cols-2 gap-2"
                  >
                    {INQUIRY_TYPES.map((option) => {
                      const active = type === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setType(option)}
                          className={`px-4 py-2.5 text-[13px] font-medium rounded-lg border text-left transition-colors cursor-pointer min-h-[42px] whitespace-nowrap ${
                            active
                              ? 'bg-[#11151C] text-white border-[#11151C]'
                              : 'bg-[#F6F7F9] text-[#344054] border-[#DFE3EA] hover:border-[#1E40AF] hover:text-[#11151C]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-[13px] font-semibold text-[#11151C] mb-2"
                    >
                      Full Name <span className="text-[#1E40AF]">*</span>
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(event) => {
                        setName(event.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Priya Nair"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full px-4 py-3 text-[15px] text-[#11151C] placeholder-[#8A94A6] bg-[#F6F7F9] border rounded-lg transition-colors focus:outline-none focus:bg-white focus:border-[#1E40AF] ${
                        errors.name ? 'border-[#DC2626]' : 'border-[#DFE3EA]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-[13px] font-semibold text-[#11151C] mb-2"
                    >
                      Email Address <span className="text-[#1E40AF]">*</span>
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="priya@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-4 py-3 text-[15px] text-[#11151C] placeholder-[#8A94A6] bg-[#F6F7F9] border rounded-lg transition-colors focus:outline-none focus:bg-white focus:border-[#1E40AF] ${
                        errors.email ? 'border-[#DC2626]' : 'border-[#DFE3EA]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="inquiry-org"
                      className="block text-[13px] font-semibold text-[#11151C] mb-2"
                    >
                      Company or Organization
                    </label>
                    <input
                      id="inquiry-org"
                      type="text"
                      autoComplete="organization"
                      value={organization}
                      onChange={(event) => setOrganization(event.target.value)}
                      placeholder="Optional"
                      className="w-full px-4 py-3 text-[15px] text-[#11151C] placeholder-[#8A94A6] bg-[#F6F7F9] border border-[#DFE3EA] rounded-lg transition-colors focus:outline-none focus:bg-white focus:border-[#1E40AF]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-timeline"
                      className="block text-[13px] font-semibold text-[#11151C] mb-2"
                    >
                      Target Timeline
                    </label>
                    <select
                      id="inquiry-timeline"
                      value={timeline}
                      onChange={(event) => setTimeline(event.target.value)}
                      className="w-full px-4 py-3 text-[15px] text-[#11151C] bg-[#F6F7F9] border border-[#DFE3EA] rounded-lg transition-colors focus:outline-none focus:bg-white focus:border-[#1E40AF] cursor-pointer"
                    >
                      {TIMELINE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="inquiry-message"
                      className="block text-[13px] font-semibold text-[#11151C]"
                    >
                      Role Details or Project Scope <span className="text-[#1E40AF]">*</span>
                    </label>
                    <span className="font-mono text-[12px] text-[#667085] tabular-nums-lining">
                      {message.length} / 1200
                    </span>
                  </div>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    maxLength={1200}
                    value={message}
                    onChange={(event) => {
                      setMessage(event.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Share the role stack, team context, or application scope you would like to discuss..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-4 py-3 text-[15px] leading-[1.6] text-[#11151C] placeholder-[#8A94A6] bg-[#F6F7F9] border rounded-lg transition-colors focus:outline-none focus:bg-white focus:border-[#1E40AF] resize-y ${
                      errors.message ? 'border-[#DC2626]' : 'border-[#DFE3EA]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#B91C1C]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-[12px] text-[#667085] leading-snug max-w-[34ch]">
                    Generates a formatted inquiry receipt saved locally and ready to send via email.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-3 text-[14px] font-semibold text-white bg-[#1E40AF] rounded-lg hover:bg-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap min-h-[46px]"
                  >
                    Prepare Inquiry Brief
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
