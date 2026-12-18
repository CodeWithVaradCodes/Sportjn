import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export type PortalRoute = '/' | '/for-creators' | '/for-brands';

interface TwoDoorsPortalProps {
  onNavigate: (route: PortalRoute) => void;
}

interface DoorCardProps {
  id: 'creators' | 'brands';
  eyebrow: string;
  title: string;
  subtitle: string;
  highlights: string[];
  ctaLabel: string;
  theme: 'blush' | 'indigo';
  isOpening: boolean;
  isZooming: boolean;
  isOtherOpening: boolean;
  enteringText: string;
  hoverPrompt: string;
  dedicatedLabel: string;
  onOpenDoor: () => void;
}

function AnimatedDoor({
  eyebrow,
  title,
  subtitle,
  highlights,
  ctaLabel,
  theme,
  isOpening,
  isZooming,
  isOtherOpening,
  enteringText,
  hoverPrompt,
  dedicatedLabel,
  onOpenDoor,
}: DoorCardProps) {
  const [hovered, setHovered] = useState(false);
  const prefersReduced = useReducedMotion();

  const isBlush = theme === 'blush';
  const doorAngle = isOpening ? -114 : hovered ? -12 : 0;

  return (
    <motion.div
      animate={{
        opacity: isOtherOpening ? 0.25 : 1,
        scale: isZooming ? 1.55 : isOpening ? 1.06 : 1,
      }}
      transition={{ duration: isZooming ? 0.52 : 0.42, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex flex-col items-center w-full"
    >
      {/* Architectural Doorway Arch / Frame */}
      <button
        type="button"
        onClick={onOpenDoor}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label={`${title} — ${ctaLabel}`}
        className="group relative w-full max-w-[390px] h-[440px] sm:h-[490px] md:h-[530px] rounded-t-[195px] rounded-b-[24px] p-3 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffc5ec] bg-[#161922] border border-black/15 shadow-[0_30px_70px_rgba(20,25,45,0.18)]"
        style={{ perspective: '1300px' }}
      >
        {/* Illuminated Interior Tunnel Revealed Behind the Door */}
        <div
          className={`relative w-full h-full rounded-t-[184px] rounded-b-[16px] overflow-hidden ${
            isBlush
              ? 'bg-gradient-to-b from-[#fff7fc] via-[#ffc5ec] to-[#d391bd]'
              : 'bg-gradient-to-b from-[#edf1ff] via-[#b3beeb] to-[#35445f]'
          }`}
        >
          {/* Interior Portal Depth Hallway */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
            <motion.div
              animate={{
                scale: isZooming ? 1.4 : isOpening ? 1.15 : 0.94,
                opacity: isOpening || hovered ? 1 : 0.5,
              }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center gap-3"
            >
              <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                <Sparkles className="w-5 h-5 text-[#18181b]" />
              </div>
              <div className="text-lg font-semibold text-[#111827] tracking-tight">
                {isOpening ? `${enteringText} ${title}...` : `${hoverPrompt} ${title}`}
              </div>
              <span className="text-xs font-medium text-[#35445f]">
                {dedicatedLabel}
              </span>
            </motion.div>
          </div>

          {/* 3D Hinged Door Leaf */}
          <motion.div
            animate={
              prefersReduced
                ? { opacity: isOpening ? 0 : 1 }
                : { rotateY: doorAngle }
            }
            transition={{
              duration: isOpening ? 0.48 : 0.3,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{
              transformOrigin: 'left center',
              transformStyle: 'preserve-3d',
            }}
            className={`relative z-10 w-full h-full rounded-t-[184px] rounded-b-[16px] p-6 sm:p-7 md:p-8 flex flex-col justify-between border shadow-inner ${
              isBlush
                ? 'bg-gradient-to-b from-[#ffdbf3] via-[#ffc5ec] to-[#eab0d7] text-[#191318] border-white/60'
                : 'bg-gradient-to-b from-[#445573] via-[#35445f] to-[#232e42] text-white border-white/20'
            }`}
          >
            {/* Molded Architectural Inner Arch Trim */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-4 rounded-t-[170px] rounded-b-[10px] border ${
                isBlush ? 'border-[#1c1c1c]/15' : 'border-white/18'
              }`}
            />

            {/* Top Center Door Kicker & Title */}
            <div className="relative z-10 pt-8 sm:pt-10 text-center">
              <div
                className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${
                  isBlush ? 'text-[#3a0422]/75' : 'text-[#ffc5ec]'
                }`}
              >
                {eyebrow}
              </div>
              <h3
                className={`mt-2.5 text-2xl sm:text-3xl md:text-[2.25rem] font-semibold tracking-tight leading-none ${
                  isBlush ? 'text-[#161215]' : 'text-white'
                }`}
              >
                {title}
              </h3>
              <p
                className={`mt-3 text-xs sm:text-sm leading-relaxed max-w-[16rem] mx-auto ${
                  isBlush ? 'text-[#2b1f27]' : 'text-white/80'
                }`}
              >
                {subtitle}
              </p>
            </div>

            {/* Middle Molded Panel & Brass/Chrome Door Handle */}
            <div className="relative z-10 flex items-center justify-between gap-3 sm:gap-4 my-auto py-3">
              <div
                className={`flex-1 rounded-xl p-3.5 sm:p-4 border space-y-2 ${
                  isBlush
                    ? 'bg-white/45 border-white/70 text-[#191318]'
                    : 'bg-black/20 border-white/15 text-white'
                }`}
              >
                {highlights.map((item) => (
                  <div key={item} className="text-xs font-medium flex items-center gap-2 leading-snug">
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        isBlush ? 'bg-[#35445f]' : 'bg-[#ffc5ec]'
                      }`}
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Sculpted Door Handle */}
              <div className="flex flex-col items-center shrink-0 pr-1">
                <div
                  className={`w-3.5 h-14 rounded-full border shadow-md transition-transform duration-300 group-hover:scale-105 ${
                    isBlush
                      ? 'bg-[#1f2430] border-[#4b5563]'
                      : 'bg-[#ffc5ec] border-white/80'
                  }`}
                />
                <div
                  className={`mt-1 w-2.5 h-2.5 rounded-full ${
                    isBlush ? 'bg-[#1f2430]/75' : 'bg-[#ffc5ec]/80'
                  }`}
                />
              </div>
            </div>

            {/* Bottom Door Threshold CTA */}
            <div className="relative z-10 pb-2 flex items-center justify-center">
              <span
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-transform duration-300 group-hover:translate-x-0.5 ${
                  isBlush
                    ? 'bg-[#1c1c1c] text-white'
                    : 'bg-[#ffc5ec] text-[#191318]'
                }`}
              >
                <span>{ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </motion.div>
        </div>
      </button>
    </motion.div>
  );
}

export function TwoDoorsPortal({ onNavigate }: TwoDoorsPortalProps) {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [openingDoor, setOpeningDoor] = useState<'creators' | 'brands' | null>(null);
  const [zoomingDoor, setZoomingDoor] = useState<'creators' | 'brands' | null>(null);

  const handleOpen = (door: 'creators' | 'brands', route: PortalRoute) => {
    if (openingDoor) return;
    setOpeningDoor(door);

    if (prefersReduced) {
      onNavigate(route);
      setOpeningDoor(null);
      return;
    }

    // Stage 1: Swing 3D door leaf open (0-420ms)
    // Stage 2: Launch full-viewport zoom tunnel right inside doorway (400-960ms)
    window.setTimeout(() => {
      setZoomingDoor(door);
    }, 360);

    window.setTimeout(() => {
      onNavigate(route);
      setZoomingDoor(null);
      setOpeningDoor(null);
    }, 920);
  };

  return (
    <section
      id="collaboration"
      className="relative bg-[#ebeeff] py-20 md:py-28 px-[5%] overflow-hidden"
    >
      {/* Full-Screen 3D Door Zoom-Through Overlay */}
      <AnimatePresence>
        {zoomingDoor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[999999] pointer-events-none flex items-center justify-center bg-black/50 backdrop-blur-sm overflow-hidden"
          >
            {/* Glowing Arch Tunnel that expands straight into the viewer before destination page appears */}
            <motion.div
              initial={{ scale: 0.42, opacity: 0.85, borderRadius: '240px 240px 32px 32px' }}
              animate={{ scale: 6.2, opacity: 1, borderRadius: '0px' }}
              transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
              className={`w-[340px] h-[480px] flex items-center justify-center shadow-2xl ${
                zoomingDoor === 'creators'
                  ? 'bg-gradient-to-b from-[#fff5fb] via-[#ffc5ec] to-white'
                  : 'bg-gradient-to-b from-[#e4e9ff] via-[#35445f] to-[#141b29]'
              }`}
            >
              <div className="text-center px-6">
                <div
                  className={`text-sm font-semibold tracking-wide ${
                    zoomingDoor === 'creators' ? 'text-[#3a0422]' : 'text-white'
                  }`}
                >
                  {zoomingDoor === 'creators' ? t.doors.door1Title : t.doors.door2Title}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="w-layout-blockcontainer container-large w-container">
        <div className="text-center max-w-[44rem] mx-auto mb-12 md:mb-16">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#35445f] mb-3">
            {t.doors.kicker}
          </div>
          <h2 className="section-title-48 text-[#1c1c1c]">{t.doors.heading}</h2>
          <p className="p3-16-regular text-[#4d4d4d] mt-3 max-w-[36rem] mx-auto">
            {t.doors.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-[880px] mx-auto items-center">
          <AnimatedDoor
            id="creators"
            eyebrow={t.doors.door1Eyebrow}
            title={t.doors.door1Title}
            subtitle={t.doors.door1Subtitle}
            highlights={[
              '+65% avg Year-1 contract value growth',
              'Proactive brand pitching & fair fee vetting',
              'Briefs respecting your competition calendar',
            ]}
            ctaLabel={t.doors.door1Cta}
            theme="blush"
            isOpening={openingDoor === 'creators'}
            isZooming={zoomingDoor === 'creators'}
            isOtherOpening={openingDoor === 'brands'}
            enteringText={t.doors.entering}
            hoverPrompt={t.doors.hoverPrompt}
            dedicatedLabel={t.doors.dedicatedLabel}
            onOpenDoor={() => handleOpen('creators', '/for-creators')}
          />

          <AnimatedDoor
            id="brands"
            eyebrow={t.doors.door2Eyebrow}
            title={t.doors.door2Title}
            subtitle={t.doors.door2Subtitle}
            highlights={[
              '4.8% average ER · 3.9x drop ROAS',
              '2–3 business day curated talent shortlist',
              '180+ ad-ready reels & horse-savvy models',
            ]}
            ctaLabel={t.doors.door2Cta}
            theme="indigo"
            isOpening={openingDoor === 'brands'}
            isZooming={zoomingDoor === 'brands'}
            isOtherOpening={openingDoor === 'creators'}
            enteringText={t.doors.entering}
            hoverPrompt={t.doors.hoverPrompt}
            dedicatedLabel={t.doors.dedicatedLabel}
            onOpenDoor={() => handleOpen('brands', '/for-brands')}
          />
        </div>
      </div>
    </section>
  );
}
