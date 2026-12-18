import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { PortalRoute } from './TwoDoorsPortal';

interface Custom404PageProps {
  onNavigate: (route: PortalRoute) => void;
}

export function Custom404Page({ onNavigate }: Custom404PageProps) {
  const prefersReduced = useReducedMotion();

  const quickLinks: { title: string; subtitle: string; route: PortalRoute; highlight?: boolean }[] = [
    {
      title: 'Home',
      subtitle: 'SportIN Sweden overview, partner brands & agency story',
      route: '/',
      highlight: true,
    },
    {
      title: 'For Creators',
      subtitle: 'Representation, roster spotlight & UGC collaborations',
      route: '/for-creators',
    },
    {
      title: 'For Brands',
      subtitle: 'Campaign matching, Equine UGC & 48h talent shortlists',
      route: '/for-brands',
    },
  ];

  return (
    <section
      aria-label="404 Page Not Found"
      className="relative min-h-screen bg-[#0a0a0c] text-white pt-24 pb-16 px-[4%] md:px-[5%] flex items-center justify-center overflow-hidden"
    >
      {/* Subtle warm radial corner glow matching screenshot composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-[40rem] h-[36rem] rounded-full bg-[radial-gradient(circle,rgba(255,94,91,0.22)_0%,rgba(211,145,189,0.08)_45%,transparent_72%)] blur-2xl"
      />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* LEFT GIANT "4" WITH TOP-LEFT CORAL ARROW */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:flex lg:col-span-4 relative items-center justify-center select-none"
        >
          {/* Left "4" block shape (matching square-cut white 4 in attached reference) */}
          <div className="relative w-full h-[500px] flex items-center justify-center">
            <svg viewBox="0 0 230 300" className="w-full h-full max-h-[500px] fill-white" aria-hidden="true">
              <rect x="14" y="10" width="54" height="190" rx="14" />
              <rect x="14" y="152" width="198" height="52" rx="14" />
              <rect x="142" y="10" width="54" height="280" rx="14" />
            </svg>

            {/* Top-left coral diagonal down-right arrow */}
            <motion.svg
              animate={prefersReduced ? undefined : { x: [0, 5, 0], y: [0, 5, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              viewBox="0 0 80 80"
              className="w-20 h-20 absolute top-8 left-24"
              aria-hidden="true"
            >
              <path
                d="M14 14 L58 58 M58 24 L58 58 L24 58"
                stroke="#ff5e5b"
                strokeWidth="15"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </motion.svg>
          </div>
        </motion.div>

        {/* CENTER WHITE ROUNDED CARD ("0" of 404) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="col-span-1 lg:col-span-4 bg-white text-[#141416] rounded-[28px] md:rounded-[34px] p-7 md:p-9 shadow-[0_32px_90px_rgba(0,0,0,0.65)] flex flex-col justify-between min-h-[470px] md:min-h-[500px]"
        >
          <div className="text-center pt-2">
            <div className="text-sm font-medium tracking-wider text-[#2c2c34]">
              ... 404 error ...
            </div>
            <h1 className="mt-3 text-[2rem] md:text-[2.35rem] font-semibold tracking-tight leading-[1.08] text-[#111319]">
              Sorry, page not found
            </h1>
            <p className="mt-3 text-xs md:text-sm text-[#6b7280] leading-relaxed max-w-[18rem] mx-auto">
              Go to other sections to learn more about SportIN Sweden
            </p>
          </div>

          {/* Interactive White-Card Links matching reference styling */}
          <div className="mt-7 space-y-3">
            {quickLinks.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => onNavigate(item.route)}
                className="group w-full text-left rounded-2xl bg-[#f3f4f6] hover:bg-[#eceef2] border border-black/5 px-5 py-4 flex items-center justify-between gap-4 cursor-pointer transition-all"
              >
                <div className="min-w-0">
                  <div
                    className={`text-base font-semibold transition-colors ${
                      item.highlight
                        ? 'text-[#ff5e5b] group-hover:text-[#e14946]'
                        : 'text-[#18181b] group-hover:text-[#ff5e5b]'
                    }`}
                  >
                    {item.title}
                  </div>
                  <div className="text-[11px] text-[#6b7280] mt-0.5 truncate">
                    {item.subtitle}
                  </div>
                </div>

                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                    item.highlight
                      ? 'bg-[#ff5e5b] text-white'
                      : 'border border-black/25 text-[#18181b] group-hover:bg-[#ff5e5b] group-hover:border-[#ff5e5b] group-hover:text-white'
                  }`}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* RIGHT GIANT "4" WITH BOTTOM-RIGHT CORAL CURVED ARROW */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:flex lg:col-span-4 relative items-center justify-center select-none"
        >
          <div className="relative w-full h-[500px] flex items-center justify-center">
            <svg viewBox="0 0 230 300" className="w-full h-full max-h-[500px] fill-white" aria-hidden="true">
              <rect x="14" y="10" width="54" height="190" rx="14" />
              <rect x="14" y="152" width="198" height="52" rx="14" />
              <rect x="142" y="10" width="54" height="280" rx="14" />
            </svg>

            {/* Bottom-right rounded corner coral arrow pointing up-left */}
            <motion.svg
              animate={prefersReduced ? undefined : { x: [0, -5, 0], y: [0, -5, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              viewBox="0 0 96 96"
              className="w-24 h-24 absolute bottom-6 left-10"
              aria-hidden="true"
            >
              <path
                d="M20 76 L20 34 Q20 20 34 20 L66 20 M34 40 L74 80 M20 20 L74 74"
                stroke="none"
                fill="none"
              />
              <path
                d="M16 78 L16 32 Q16 16 32 16 L66 16"
                stroke="#ff5e5b"
                strokeWidth="15"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M22 22 L76 76"
                stroke="#ff5e5b"
                strokeWidth="15"
                strokeLinecap="round"
                fill="none"
              />
            </motion.svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
