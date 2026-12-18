import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone, X } from 'lucide-react';
import { ModalFlowType, SPORTIN_AGENCY } from '../data/metapicExactData';
import { MetapicLogo } from './MetapicLogo';

interface MetapicModalProps {
  flow: ModalFlowType | null;
  onClose: () => void;
  onSwitchFlow: (flow: ModalFlowType) => void;
}

const FLOW_META: Record<
  ModalFlowType,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaLabel: string;
    accentBg: string;
    accentText: string;
  }
> = {
  'signup-creator': {
    eyebrow: 'For Creators · Roster Application',
    title: 'Apply to join SportIN Sweden’s 45+ roster',
    subtitle:
      'Proactive Nordic & European brand pitching, contract negotiation (+65% Year-1 value growth), and campaign management centered around your riding calendar.',
    ctaLabel: 'Submit Creator Application',
    accentBg: '#d391bd',
    accentText: '#ffffff',
  },
  'signup-brand': {
    eyebrow: 'For Brands · Campaign Brief',
    title: 'Launch an equestrian or sport campaign',
    subtitle:
      'Receive a curated shortlist from our 45+ vetted riders, UGC creators, and horse-savvy models within 2–3 business days.',
    ctaLabel: 'Send Campaign Brief',
    accentBg: '#35445f',
    accentText: '#ffffff',
  },
  'book-demo': {
    eyebrow: 'For Brands · Skurup Studio Consultation',
    title: 'Book a meeting with SportIN Sweden',
    subtitle:
      'Meet founder Sofia Wugk Tofält and our team to plan influencer drops, all-weather 9:16 UGC bundles, or on-location model casting.',
    ctaLabel: 'Request Intro Meeting',
    accentBg: '#35445f',
    accentText: '#ffffff',
  },
  'login-creator': {
    eyebrow: 'Creator Representation',
    title: 'Apply as a SportIN Creator or Model',
    subtitle:
      'Share your social handle, riding discipline, and competition goals. Every profile is reviewed personally by our Skurup team within 2–3 business days.',
    ctaLabel: 'Submit Creator Profile',
    accentBg: '#d391bd',
    accentText: '#ffffff',
  },
  'login-brand': {
    eyebrow: 'Brand Partnerships',
    title: 'Request a Brand Campaign Shortlist',
    subtitle:
      'Access Nordic and European riders achieving 4.8% avg engagement and up to 3.9x tracked ROAS on seasonal launches.',
    ctaLabel: 'Request Brand Shortlist',
    accentBg: '#35445f',
    accentText: '#ffffff',
  },
  contact: {
    eyebrow: 'Direct Studio Contact · Skurup',
    title: 'Contact SportIN Sweden directly',
    subtitle:
      'Reach founder Sofia Wugk Tofält and our studio team at Annavälla 125, Skurup. Weekday response guaranteed within 24 hours.',
    ctaLabel: 'Send Studio Inquiry',
    accentBg: '#ffc5ec',
    accentText: '#3a0422',
  },
};

const CREATOR_DISCIPLINES = [
  'Show Jumping',
  'Dressage',
  'Icelandic Horse',
  'All-Weather UGC Creator',
  'Horse-Savvy Model',
  'Wider Sport / Endurance',
];

const BRAND_CAMPAIGN_TYPES = [
  'Creator / Influencer Launch',
  'All-Weather 9:16 UGC Package',
  'Horse-Savvy Model Casting',
  'Multi-Month Ambassadorship',
  'Wider Sport & Wellness Activation',
];

export function MetapicModal({ flow, onClose, onSwitchFlow }: MetapicModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [handleOrCompany, setHandleOrCompany] = useState('');
  const [focusArea, setFocusArea] = useState(CREATOR_DISCIPLINES[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const isCreatorFlow = flow === 'signup-creator' || flow === 'login-creator';

  useEffect(() => {
    setSubmitted(false);
    setFocusArea(isCreatorFlow ? CREATOR_DISCIPLINES[0] : BRAND_CAMPAIGN_TYPES[0]);
  }, [flow, isCreatorFlow]);

  useEffect(() => {
    if (!flow) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [flow, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!flow) return;

    try {
      const existing = JSON.parse(
        localStorage.getItem('sportin_inquiries_v1') || '[]'
      );
      existing.unshift({
        flow,
        name: name.trim(),
        email: email.trim(),
        handleOrCompany: handleOrCompany.trim(),
        focusArea,
        message: message.trim(),
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem(
        'sportin_inquiries_v1',
        JSON.stringify(existing.slice(0, 20))
      );
    } catch {
      // Ignore storage quota errors
    }

    setSubmitted(true);
  };

  const meta = flow ? FLOW_META[flow] : null;
  const focusOptions = isCreatorFlow ? CREATOR_DISCIPLINES : BRAND_CAMPAIGN_TYPES;

  return (
    <AnimatePresence>
      {flow && meta && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[999999] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sportin-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[540px] bg-white text-black rounded-[1.75rem] shadow-2xl overflow-hidden border border-black/10"
          >
            {/* Header Bar */}
            <div className="bg-black text-white px-6 py-5 flex items-center justify-between">
              <MetapicLogo variant="light" className="h-[24px] w-auto object-contain" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {/* Role / Mode Quick Switcher */}
              <div className="flex flex-wrap gap-2 mb-6">
                <button
                  type="button"
                  onClick={() => onSwitchFlow('signup-creator')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    flow === 'signup-creator' || flow === 'login-creator'
                      ? 'bg-[#d391bd] text-white'
                      : 'bg-[#f6f8ff] text-[#35445f] hover:bg-[#dde2ff]'
                  }`}
                >
                  For Creators
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchFlow('signup-brand')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    flow === 'signup-brand' || flow === 'login-brand'
                      ? 'bg-[#35445f] text-white'
                      : 'bg-[#f6f8ff] text-[#35445f] hover:bg-[#dde2ff]'
                  }`}
                >
                  For Brands
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchFlow('book-demo')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    flow === 'book-demo'
                      ? 'bg-black text-white'
                      : 'bg-[#f6f8ff] text-[#35445f] hover:bg-[#dde2ff]'
                  }`}
                >
                  Book Meeting
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchFlow('contact')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    flow === 'contact'
                      ? 'bg-[#ffc5ec] text-[#3a0422]'
                      : 'bg-[#f6f8ff] text-[#35445f] hover:bg-[#dde2ff]'
                  }`}
                >
                  Skurup Studio
                </button>
              </div>

              {submitted ? (
                <div className="bg-[#f6f8ff] rounded-2xl p-6 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#35445f] mx-auto" />
                  <h3 className="text-xl font-semibold text-black">
                    Inquiry sent to SportIN Sweden
                  </h3>
                  <p className="text-sm text-[#4d4d4d] leading-relaxed">
                    Thank you{name ? `, ${name}` : ''}. Founder {SPORTIN_AGENCY.founder} and our Skurup studio have received your{' '}
                    <span className="font-semibold text-black">{focusArea}</span> details from{' '}
                    <span className="font-semibold text-black">{email}</span> and will reply within 24 hours on weekdays.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-2 px-6 py-2.5 rounded-full text-xs font-semibold bg-black text-white hover:bg-[#1c1c1c] transition-colors cursor-pointer"
                  >
                    Return to SportIN Sweden
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-[#35445f]">{meta.eyebrow}</p>
                    <h3
                      id="sportin-modal-title"
                      className="text-2xl font-semibold tracking-tight text-black mt-1"
                    >
                      {meta.title}
                    </h3>
                    <p className="text-sm text-[#4d4d4d] mt-1.5 leading-relaxed">
                      {meta.subtitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="modal-name"
                        className="block text-xs font-semibold text-black mb-1.5"
                      >
                        Full name
                      </label>
                      <input
                        id="modal-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={isCreatorFlow ? 'Ebba Nilsson' : 'Sofia Lindberg'}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#f9f9f9] border border-stone-200 text-sm text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35445f]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="modal-email"
                        className="block text-xs font-semibold text-black mb-1.5"
                      >
                        {isCreatorFlow ? 'Email address' : 'Work email'}
                      </label>
                      <input
                        id="modal-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={isCreatorFlow ? 'rider@studio.se' : 'marketing@brand.se'}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#f9f9f9] border border-stone-200 text-sm text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35445f]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="modal-handle"
                        className="block text-xs font-semibold text-black mb-1.5"
                      >
                        {isCreatorFlow ? 'Instagram / TikTok Handle' : 'Brand / Company Name'}
                      </label>
                      <input
                        id="modal-handle"
                        type="text"
                        required
                        value={handleOrCompany}
                        onChange={(e) => setHandleOrCompany(e.target.value)}
                        placeholder={isCreatorFlow ? '@yourhandle' : 'Equestrian Label AB'}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#f9f9f9] border border-stone-200 text-sm text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35445f]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="modal-focus"
                        className="block text-xs font-semibold text-black mb-1.5"
                      >
                        {isCreatorFlow ? 'Discipline / Vertical' : 'Campaign Focus'}
                      </label>
                      <select
                        id="modal-focus"
                        value={focusArea}
                        onChange={(e) => setFocusArea(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#f9f9f9] border border-stone-200 text-sm text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35445f]"
                      >
                        {focusOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="modal-message"
                      className="block text-xs font-semibold text-black mb-1.5"
                    >
                      {isCreatorFlow
                        ? 'Achievements, stable base & goals'
                        : 'Campaign timeline, products & target market'}
                    </label>
                    <textarea
                      id="modal-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        isCreatorFlow
                          ? 'Tell us about your riding background, audience, and dream partner brands...'
                          : 'Share launch dates, preferred formats (Reels, UGC, Casting), or target regions...'
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-[#f9f9f9] border border-stone-200 text-sm text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35445f]"
                    />
                  </div>

                  {/* Direct Skurup Contact Strip */}
                  <div className="rounded-xl bg-[#f9f9fb] border border-black/5 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#4d4d4d]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#35445f]" />
                      {SPORTIN_AGENCY.address}
                    </span>
                    <span className="inline-flex items-center gap-3">
                      <a
                        href={`mailto:${SPORTIN_AGENCY.email}`}
                        className="inline-flex items-center gap-1 text-[#35445f] font-medium hover:underline"
                      >
                        <Mail className="w-3 h-3" />
                        {SPORTIN_AGENCY.email}
                      </a>
                      <a
                        href={`tel:${SPORTIN_AGENCY.phoneHref}`}
                        className="inline-flex items-center gap-1 text-[#35445f] font-medium hover:underline"
                      >
                        <Phone className="w-3 h-3" />
                        {SPORTIN_AGENCY.phoneDisplay}
                      </a>
                    </span>
                  </div>

                  <button
                    type="submit"
                    style={{ backgroundColor: meta.accentBg, color: meta.accentText }}
                    className="w-full mt-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <span>{meta.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
