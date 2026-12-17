import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { ModalFlowType, OFFICE_LOCATIONS } from '../data/metapicExactData';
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
    eyebrow: 'For Creators',
    title: 'Join Europe’s leading creator commerce network',
    subtitle:
      'Create trackable links across 2,000+ brands, track real-time clicks, and earn performance payouts above €50.',
    ctaLabel: 'Create Creator Account',
    accentBg: '#d391bd',
    accentText: '#ffffff',
  },
  'signup-brand': {
    eyebrow: 'For Brands · Self-Service',
    title: 'Launch performance creator campaigns fast',
    subtitle:
      'Access 100,000+ vetted creators across 18+ markets with transparent CPC and CPS attribution.',
    ctaLabel: 'Get Brand Access',
    accentBg: '#35445f',
    accentText: '#ffffff',
  },
  'book-demo': {
    eyebrow: 'For Brands · Managed Agency',
    title: 'Book a tailored SportIN Sweden walkthrough',
    subtitle:
      'Tell us about your goals, target markets, and timeline—our local team will match you with the right creators.',
    ctaLabel: 'Request Demo',
    accentBg: '#35445f',
    accentText: '#ffffff',
  },
  'login-creator': {
    eyebrow: 'Creator Portal',
    title: 'Log in as a Creator',
    subtitle: 'Access your active brand campaigns, My Page links, and payout ledger.',
    ctaLabel: 'Log in to Creator Dashboard',
    accentBg: '#d391bd',
    accentText: '#ffffff',
  },
  'login-brand': {
    eyebrow: 'Brand Portal',
    title: 'Log in as Brand',
    subtitle: 'Review live campaign ROAS, creator applications, and conversion reports.',
    ctaLabel: 'Log in to Brand Suite',
    accentBg: '#35445f',
    accentText: '#ffffff',
  },
  contact: {
    eyebrow: 'Local Support',
    title: 'Contact your local SportIN Sweden team',
    subtitle: 'Select an office and share how we can help with your creator or brand inquiries.',
    ctaLabel: 'Send Message',
    accentBg: '#ffc5ec',
    accentText: '#3a0422',
  },
};

export function MetapicModal({ flow, onClose, onSwitchFlow }: MetapicModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [handleOrCompany, setHandleOrCompany] = useState('');
  const [market, setMarket] = useState('Stockholm');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
  }, [flow]);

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
        localStorage.getItem('metapic_submissions_v1') || '[]'
      );
      existing.unshift({
        flow,
        name: name.trim(),
        email: email.trim(),
        handleOrCompany: handleOrCompany.trim(),
        market,
        message: message.trim(),
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem(
        'metapic_submissions_v1',
        JSON.stringify(existing.slice(0, 20))
      );
    } catch {
      // Ignore storage quota errors
    }

    setSubmitted(true);
  };

  const meta = flow ? FLOW_META[flow] : null;
  const isLogin = flow === 'login-creator' || flow === 'login-brand';
  const isCreator = flow === 'signup-creator' || flow === 'login-creator';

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
          aria-labelledby="metapic-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[520px] bg-white text-black rounded-[1.75rem] shadow-2xl overflow-hidden border border-black/10"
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
                    flow === 'signup-creator'
                      ? 'bg-[#d391bd] text-white'
                      : 'bg-[#f6f8ff] text-[#35445f] hover:bg-[#dde2ff]'
                  }`}
                >
                  Creator Sign up
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchFlow('signup-brand')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    flow === 'signup-brand'
                      ? 'bg-[#35445f] text-white'
                      : 'bg-[#f6f8ff] text-[#35445f] hover:bg-[#dde2ff]'
                  }`}
                >
                  Brand Sign up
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
                  Book a Demo
                </button>
              </div>

              {submitted ? (
                <div className="bg-[#f6f8ff] rounded-2xl p-6 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#35445f] mx-auto" />
                  <h3 className="text-xl font-semibold text-black">
                    {isLogin ? 'Signed in to preview portal' : 'Request received'}
                  </h3>
                  <p className="text-sm text-[#4d4d4d] leading-relaxed">
                    Thank you{name ? `, ${name}` : ''}. Our {market} team has registered{' '}
                    <span className="font-semibold text-black">{email}</span> and will reach out shortly.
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
                    <p className="text-xs font-semibold text-[#35445f]">
                      {meta.eyebrow}
                    </p>
                    <h3
                      id="metapic-modal-title"
                      className="text-2xl font-semibold tracking-tight text-black mt-1"
                    >
                      {meta.title}
                    </h3>
                    <p className="text-sm text-[#4d4d4d] mt-1.5 leading-relaxed">
                      {meta.subtitle}
                    </p>
                  </div>

                  {!isLogin && (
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
                        placeholder={isCreator ? 'Sofia Lindqvist' : 'Alex Bergström'}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#f9f9f9] border border-stone-200 text-sm text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35445f]"
                      />
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="modal-email"
                      className="block text-xs font-semibold text-black mb-1.5"
                    >
                      {isCreator ? 'Email address' : 'Work email'}
                    </label>
                    <input
                      id="modal-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={isCreator ? 'creator@studio.se' : 'marketing@brand.com'}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#f9f9f9] border border-stone-200 text-sm text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35445f]"
                    />
                  </div>

                  {isLogin ? (
                    <div>
                      <label
                        htmlFor="modal-password"
                        className="block text-xs font-semibold text-black mb-1.5"
                      >
                        Password
                      </label>
                      <input
                        id="modal-password"
                        type="password"
                        required
                        minLength={6}
                        placeholder="••••••••"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#f9f9f9] border border-stone-200 text-sm text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35445f]"
                      />
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label
                            htmlFor="modal-handle"
                            className="block text-xs font-semibold text-black mb-1.5"
                          >
                            {isCreator ? 'Instagram / TikTok Handle' : 'Brand / Company'}
                          </label>
                          <input
                            id="modal-handle"
                            type="text"
                            required
                            value={handleOrCompany}
                            onChange={(e) => setHandleOrCompany(e.target.value)}
                            placeholder={isCreator ? '@yourhandle' : 'Brand AB'}
                            className="w-full px-4 py-2.5 rounded-xl bg-[#f9f9f9] border border-stone-200 text-sm text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35445f]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="modal-market"
                            className="block text-xs font-semibold text-black mb-1.5"
                          >
                            Local Office / Market
                          </label>
                          <select
                            id="modal-market"
                            value={market}
                            onChange={(e) => setMarket(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl bg-[#f9f9f9] border border-stone-200 text-sm text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35445f]"
                          >
                            {OFFICE_LOCATIONS.map((loc) => (
                              <option key={loc.city} value={loc.city}>
                                {loc.city}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {(flow === 'contact' || flow === 'book-demo') && (
                        <div>
                          <label
                            htmlFor="modal-message"
                            className="block text-xs font-semibold text-black mb-1.5"
                          >
                            Goals or message
                          </label>
                          <textarea
                            id="modal-message"
                            rows={3}
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Share your target markets, timeline, or campaign questions..."
                            className="w-full px-4 py-2.5 rounded-xl bg-[#f9f9f9] border border-stone-200 text-sm text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35445f]"
                          />
                        </div>
                      )}
                    </>
                  )}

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
