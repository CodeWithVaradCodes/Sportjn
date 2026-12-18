import { motion, useReducedMotion } from 'framer-motion';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function PartnerLogoSet({ setKey }: { setKey: string }) {
  return (
    <div className="flex items-center shrink-0 flex-nowrap" aria-hidden={setKey === 'clone'}>
      {/* 1. EQUESTRIAN STOCKHOLM (sportin-sweden.ai.studio verified partner) */}
      <span className="w-1 h-1 rounded-full bg-white/40 mx-6 md:mx-8 inline-block shrink-0" aria-hidden="true" />
      <div className="inline-flex items-center gap-2 text-[#ebebeb] opacity-95 hover:opacity-100 transition-opacity shrink-0" aria-label="Equestrian Stockholm">
        <svg viewBox="0 0 170 26" className="h-[19px] md:h-[21px] w-auto fill-current" aria-hidden="true">
          <polygon points="10,2 18,13 10,24 2,13" stroke="currentColor" strokeWidth="1.3" fill="none" />
          <text x="6.2" y="16" fontFamily="Georgia, serif" fontSize="8" fontWeight="700">
            ES
          </text>
          <text
            x="24"
            y="12"
            fontFamily="'Urbanist', sans-serif"
            fontWeight="600"
            fontSize="9.5"
            letterSpacing="2.4"
          >
            EQUESTRIAN
          </text>
          <text
            x="24"
            y="22"
            fontFamily="'Urbanist', sans-serif"
            fontWeight="500"
            fontSize="8.5"
            letterSpacing="2.8"
          >
            STOCKHOLM
          </text>
        </svg>
      </div>

      {/* 2. HANSBO SPORT (sportin-sweden.ai.studio verified partner) */}
      <span className="w-1 h-1 rounded-full bg-white/40 mx-6 md:mx-8 inline-block shrink-0" aria-hidden="true" />
      <div className="inline-flex items-center gap-2 text-[#e6e6e6] opacity-95 hover:opacity-100 transition-opacity shrink-0" aria-label="Hansbo Sport">
        <svg viewBox="0 0 132 24" className="h-[18px] md:h-[20px] w-auto fill-current" aria-hidden="true">
          <rect x="0" y="3" width="3.2" height="18" rx="0.5" />
          <rect x="8.5" y="3" width="3.2" height="18" rx="0.5" />
          <rect x="0" y="10.4" width="11.7" height="3" />
          <text
            x="17"
            y="18.5"
            fontFamily="Impact, 'Arial Narrow', 'Urbanist', sans-serif"
            fontWeight="900"
            fontSize="18.5"
            letterSpacing="0.4"
            textLength="112"
            lengthAdjust="spacingAndGlyphs"
          >
            HANSBO SPORT
          </text>
        </svg>
      </div>

      {/* 3. uhip (sportin-sweden.ai.studio verified partner) */}
      <span className="w-1 h-1 rounded-full bg-white/40 mx-6 md:mx-8 inline-block shrink-0" aria-hidden="true" />
      <div className="inline-flex items-center gap-1.5 text-[#ececec] opacity-95 hover:opacity-100 transition-opacity shrink-0" aria-label="Uhip">
        <svg viewBox="0 0 72 26" className="h-[20px] md:h-[22px] w-auto fill-current" aria-hidden="true">
          <path d="M9 5c3.5-3 9.5-3 13 0" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" fill="none" />
          <text
            x="2"
            y="22"
            fontFamily="'Urbanist', 'Arial Rounded MT Bold', sans-serif"
            fontWeight="800"
            fontSize="21"
            letterSpacing="-0.6"
          >
            uhip
          </text>
        </svg>
      </div>

      {/* 4. HERBOX (sportin-sweden.ai.studio verified partner) */}
      <span className="w-1 h-1 rounded-full bg-white/40 mx-6 md:mx-8 inline-block shrink-0" aria-hidden="true" />
      <div className="inline-flex items-center gap-1.5 text-[#e6e6e6] opacity-95 hover:opacity-100 transition-opacity shrink-0" aria-label="Herbox">
        <svg viewBox="0 0 112 24" className="h-[17px] md:h-[19px] w-auto fill-current" aria-hidden="true">
          <rect x="1" y="4" width="15" height="15" rx="3" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M8.5 7.5v8M4.5 11.5h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <text
            x="22"
            y="17.5"
            fontFamily="'Urbanist', sans-serif"
            fontWeight="800"
            fontSize="16"
            letterSpacing="1.6"
          >
            HERBOX
          </text>
        </svg>
      </div>

      {/* 5. PS of Sweden */}
      <span className="w-1 h-1 rounded-full bg-white/40 mx-6 md:mx-8 inline-block shrink-0" aria-hidden="true" />
      <div className="inline-flex items-center gap-1.5 text-[#ebebeb] opacity-95 hover:opacity-100 transition-opacity shrink-0" aria-label="PS of Sweden">
        <svg viewBox="0 0 142 26" className="h-[19px] md:h-[21px] w-auto fill-current" aria-hidden="true">
          <circle cx="9" cy="13" r="7.5" stroke="currentColor" strokeWidth="1.2" fill="none" />
          <text
            x="4.5"
            y="16.5"
            fontFamily="Georgia, serif"
            fontStyle="italic"
            fontWeight="700"
            fontSize="9.5"
          >
            PS
          </text>
          <text
            x="22"
            y="18.5"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontStyle="italic"
            fontSize="17"
            letterSpacing="0.3"
          >
            PS of Sweden
          </text>
        </svg>
      </div>

      {/* 6. ARIAT */}
      <span className="w-1 h-1 rounded-full bg-white/40 mx-6 md:mx-8 inline-block shrink-0" aria-hidden="true" />
      <div className="inline-flex items-center text-[#ebebeb] opacity-95 hover:opacity-100 transition-opacity shrink-0" aria-label="Ariat">
        <svg viewBox="0 0 96 26" className="h-[18px] md:h-[20px] w-auto fill-current" aria-hidden="true">
          <path d="M3 19L10 5l7 14h-3.2l-3.8-8-3.8 8H3z" />
          <path d="M7.5 19c1.2-3 3.8-3 5 0" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <text
            x="22"
            y="18.5"
            fontFamily="Georgia, serif"
            fontWeight="700"
            fontSize="17"
            letterSpacing="2"
          >
            ARIAT
          </text>
        </svg>
      </div>

      {/* 7. arla */}
      <span className="w-1 h-1 rounded-full bg-white/40 mx-6 md:mx-8 inline-block shrink-0" aria-hidden="true" />
      <div className="inline-flex items-center text-[#ececec] opacity-95 hover:opacity-100 transition-opacity shrink-0" aria-label="Arla">
        <svg viewBox="0 0 74 26" className="h-[19px] md:h-[21px] w-auto fill-current" aria-hidden="true">
          <ellipse cx="11" cy="13" rx="9" ry="7" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <path d="M8 14c1.5-3.2 4.5-4.5 6.5-3-1.2 2.8-3.8 4-6.5 3z" />
          <text
            x="25"
            y="18.5"
            fontFamily="'Urbanist', sans-serif"
            fontWeight="800"
            fontSize="19"
            letterSpacing="-0.5"
          >
            arla
          </text>
        </svg>
      </div>

      {/* 8. Hippocrates */}
      <span className="w-1 h-1 rounded-full bg-white/40 mx-6 md:mx-8 inline-block shrink-0" aria-hidden="true" />
      <div className="inline-flex items-center text-[#e6e6e6] opacity-95 hover:opacity-100 transition-opacity shrink-0" aria-label="Hippocrates">
        <svg viewBox="0 0 138 26" className="h-[18px] md:h-[20px] w-auto fill-current" aria-hidden="true">
          <path d="M5 17V9a6 6 0 0 1 12 0v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
          <circle cx="11" cy="11" r="1.8" />
          <text
            x="23"
            y="18"
            fontFamily="'Urbanist', sans-serif"
            fontWeight="700"
            fontSize="16"
            letterSpacing="-0.2"
          >
            Hippocrates
          </text>
        </svg>
      </div>

      {/* 9. Q Stable */}
      <span className="w-1 h-1 rounded-full bg-white/40 mx-6 md:mx-8 inline-block shrink-0" aria-hidden="true" />
      <div className="inline-flex items-center text-[#e6e6e6] opacity-95 hover:opacity-100 transition-opacity shrink-0" aria-label="Q Stable">
        <svg viewBox="0 0 112 26" className="h-[18px] md:h-[20px] w-auto fill-current" aria-hidden="true">
          <circle cx="10" cy="13" r="7.5" stroke="currentColor" strokeWidth="2.2" fill="none" />
          <line x1="12" y1="15" x2="18.5" y2="21.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <text
            x="24"
            y="18"
            fontFamily="'Urbanist', sans-serif"
            fontWeight="700"
            fontSize="15.5"
            letterSpacing="0.9"
          >
            Q STABLE
          </text>
        </svg>
      </div>

      {/* 10. FAE For Safety */}
      <span className="w-1 h-1 rounded-full bg-white/40 mx-6 md:mx-8 inline-block shrink-0" aria-hidden="true" />
      <div className="inline-flex items-center text-[#e6e6e6] opacity-95 hover:opacity-100 transition-opacity shrink-0" aria-label="FAE For Safety">
        <svg viewBox="0 0 144 26" className="h-[18px] md:h-[20px] w-auto fill-current" aria-hidden="true">
          <path d="M10 3l7 3v6c0 4.8-3 8.5-7 10-4-1.5-7-5.2-7-10V6l7-3z" stroke="currentColor" strokeWidth="1.6" fill="none" />
          <path d="M10 8.5v6M7 11.5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <text
            x="23"
            y="18"
            fontFamily="'Urbanist', sans-serif"
            fontWeight="700"
            fontSize="14.5"
            letterSpacing="0.6"
          >
            FAE FOR SAFETY
          </text>
        </svg>
      </div>

      {/* 11. FAGER */}
      <span className="w-1 h-1 rounded-full bg-white/40 mx-6 md:mx-8 inline-block shrink-0" aria-hidden="true" />
      <div className="inline-flex items-center text-[#e6e6e6] opacity-95 hover:opacity-100 transition-opacity shrink-0" aria-label="Fager">
        <svg viewBox="0 0 96 26" className="h-[18px] md:h-[20px] w-auto fill-current" aria-hidden="true">
          <circle cx="8" cy="13" r="5" stroke="currentColor" strokeWidth="1.8" fill="none" />
          <circle cx="15" cy="13" r="5" stroke="currentColor" strokeWidth="1.8" fill="none" />
          <text
            x="25"
            y="18"
            fontFamily="'Urbanist', sans-serif"
            fontWeight="700"
            fontSize="15.5"
            letterSpacing="2.4"
          >
            FAGER
          </text>
        </svg>
      </div>
    </div>
  );
}

export function PartnerLogosMarquee() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.25, ease: EASE_OUT }}
      className="w-full relative z-[4] mt-1 md:mt-2 border-t border-white/15 pt-3.5 pb-2.5 overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_6%,black_94%,transparent_100%)]"
    >
      <motion.div
        className="flex flex-nowrap items-center w-max select-none"
        animate={prefersReduced ? undefined : { x: ['0%', '-50%'] }}
        transition={{
          duration: 22,
          ease: 'linear',
          repeat: Infinity,
        }}
      >
        <PartnerLogoSet setKey="primary" />
        <PartnerLogoSet setKey="clone" />
      </motion.div>
    </motion.div>
  );
}
