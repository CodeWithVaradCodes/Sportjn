import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export type PortalRoute = '/' | '/for-creators' | '/for-brands';

interface TwoDoorsPortalProps {
  onNavigate: (route: PortalRoute) => void;
}

interface DoorCardProps {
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

function ArchitecturalDoor({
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
  const doorAngle = isOpening ? -112 : hovered ? -18 : 0;

  return (
    <motion.div
      animate={{
        opacity: isOtherOpening ? 0.22 : 1,
        scale: isZooming ? 1.52 : isOpening ? 1.05 : 1,
      }}
      transition={{ duration: isZooming ? 0.54 : 0.42, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex flex-col items-center w-full"
    >
      {/* Crisp Architectural Rectangular Doorway + Stage Floor Contact */}
      <button
        type="button"
        onClick={onOpenDoor}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label={`${title} — ${ctaLabel}`}
        className="group relative w-[265px] sm:w-[295px] md:w-[320px] h-[395px] sm:h-[435px] md:h-[465px] rounded-t-[8px] rounded-b-[2px] p-[9px] pb-0 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffc5ec] bg-gradient-to-b from-[#252b38] to-[#121620] border border-white/15 shadow-[0_32px_72px_rgba(0,0,0,0.65)]"
        style={{ perspective: '1400px' }}
      >
        {/* Warm Illuminated Room / Portal Depth Revealed Inside */}
        <div
          className={`relative w-full h-full rounded-t-[3px] overflow-hidden ${
            isBlush
              ? 'bg-gradient-to-b from-[#fff5fb] via-[#ffc5ec] to-[#9b5d85]'
              : 'bg-gradient-to-b from-[#eef2ff] via-[#b3beeb] to-[#27344d]'
          }`}
        >
          {/* Interior glowing room perspective rays */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(255,255,255,0.9),transparent_68%)]"
          />

          <div className="relative z-0 h-full flex flex-col items-center justify-center p-6 text-center">
            <motion.div
              animate={{
                scale: isZooming ? 1.38 : isOpening ? 1.12 : 0.92,
                opacity: isOpening || hovered ? 1 : 0.45,
              }}
              transition={{ duration: 0.38 }}
              className="flex flex-col items-center gap-2.5"
            >
              <div className="w-11 h-11 rounded-full bg-white shadow-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#18181b]" />
              </div>
              <div className="text-base sm:text-lg font-semibold text-[#111827] tracking-tight">
                {isOpening ? `${enteringText} ${title}...` : `${hoverPrompt} ${title}`}
              </div>
              <span className="text-xs font-medium text-[#35445f]">
                {dedicatedLabel}
              </span>
            </motion.div>
          </div>

          {/* 3D Hinged Rectangular Door Slab (matches architectural molded slab from video) */}
          <motion.div
            animate={
              prefersReduced
                ? { opacity: isOpening ? 0 : 1 }
                : { rotateY: doorAngle }
            }
            transition={{
              duration: isOpening ? 0.5 : 0.32,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{
              transformOrigin: 'left center',
              transformStyle: 'preserve-3d',
            }}
            className={`absolute inset-0 z-10 w-full h-full rounded-t-[3px] px-5 pt-6 pb-5 flex flex-col justify-between border shadow-[inset_0_1px_0_rgba(255,255,255,0.35),8px_0_24px_rgba(0,0,0,0.35)] ${
              isBlush
                ? 'bg-gradient-to-b from-[#f8bee4] via-[#eaa3d2] to-[#cb7db0] text-[#1c1319] border-[#ffddf3]/60'
                : 'bg-gradient-to-b from-[#495c7e] via-[#35445f] to-[#232f44] text-white border-white/25'
            }`}
          >
            {/* Left vertical brass/chrome hinges */}
            <div aria-hidden="true" className="pointer-events-none absolute left-0 top-12 w-[4px] h-6 rounded-r bg-white/35" />
            <div aria-hidden="true" className="pointer-events-none absolute left-0 bottom-14 w-[4px] h-6 rounded-r bg-white/35" />

            {/* Top Recessed Molded Panel — Title & Eyebrow */}
            <div
              className={`relative rounded-[4px] p-4 border shadow-[inset_2px_2px_6px_rgba(0,0,0,0.16),inset_-1px_-1px_4px_rgba(255,255,255,0.22)] ${
                isBlush
                  ? 'bg-[#f4b0dc]/45 border-[#a85c8d]/30'
                  : 'bg-[#2a374e]/55 border-black/25'
              }`}
            >
              <div
                className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
                  isBlush ? 'text-[#3a0422]/75' : 'text-[#ffc5ec]'
                }`}
              >
                {eyebrow}
              </div>
              <h3
                className={`mt-1.5 text-2xl sm:text-[1.75rem] font-semibold tracking-tight leading-none ${
                  isBlush ? 'text-[#181216]' : 'text-white'
                }`}
              >
                {title}
              </h3>
              <p
                className={`mt-2 text-xs leading-relaxed ${
                  isBlush ? 'text-[#2b1f27]' : 'text-white/80'
                }`}
              >
                {subtitle}
              </p>
            </div>

            {/* Lock Rail with Round Brass / Nickel Doorknob */}
            <div className="relative flex items-center justify-end pr-0.5 py-1">
              <div
                aria-hidden="true"
                className="flex flex-col items-center justify-center rounded-full px-1 py-1.5 bg-black/15 border border-white/20 shadow-md"
              >
                <div
                  className={`w-5 h-5 rounded-full shadow-[0_2px_6px_rgba(0,0,0,0.45),inset_0_1px_2px_rgba(255,255,255,0.85)] transition-transform duration-300 group-hover:scale-110 ${
                    isBlush
                      ? 'bg-gradient-to-br from-[#f8e7b8] via-[#d7b068] to-[#8c682a]'
                      : 'bg-gradient-to-br from-[#ffffff] via-[#d1d5db] to-[#6b7280]'
                  }`}
                />
                <span className="mt-1 w-1 h-2 rounded-full bg-black/65" />
              </div>
            </div>

            {/* Bottom Recessed Molded Panel — Key Highlights */}
            <div
              className={`rounded-[4px] p-4 border space-y-2 shadow-[inset_2px_2px_6px_rgba(0,0,0,0.16),inset_-1px_-1px_4px_rgba(255,255,255,0.2)] ${
                isBlush
                  ? 'bg-[#f4b0dc]/40 border-[#a85c8d]/30'
                  : 'bg-[#2a374e]/55 border-black/25'
              }`}
            >
              {highlights.map((item) => (
                <div key={item} className="text-[11.5px] font-medium flex items-start gap-2 leading-snug">
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 mt-1.5 ${
                      isBlush ? 'bg-[#35445f]' : 'bg-[#ffc5ec]'
                    }`}
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </button>

      {/* Subtle Luminous Door Threshold Glow on the Floor Baseline */}
      <div
        aria-hidden="true"
        className={`w-[240px] sm:w-[270px] md:w-[295px] h-2 blur-md transition-opacity duration-300 ${
          hovered || isOpening ? 'opacity-90' : 'opacity-30'
        } ${isBlush ? 'bg-[#ffc5ec]' : 'bg-[#b3beeb]'}`}
      />

      {/* Clean Floor Label & Action Trigger Below the Door Threshold */}
      <button
        type="button"
        onClick={onOpenDoor}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border cursor-pointer transition-all ${
          isBlush
            ? 'bg-[#ffc5ec] text-[#191318] border-[#ffc5ec] hover:bg-[#f2aad9]'
            : 'bg-[#35445f] text-white border-white/25 hover:bg-[#46597b]'
        }`}
      >
        <span>{ctaLabel}</span>
        <ArrowUpRight className="w-4 h-4" />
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

    // Stage 1: Swing 3D rectangular door slab open smoothly (0-420ms)
    // Stage 2: Launch full-viewport zoom tunnel right inside doorway (380-940ms)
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
      className="relative bg-gradient-to-b from-[#0b0e14] via-[#101521] to-[#0b0e14] text-white py-20 md:py-28 px-[5%] overflow-hidden"
    >
      {/* Subtle architectural spotlight halo behind the two doors */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[56rem] h-[28rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(179,190,235,0.16),rgba(255,197,236,0.08)_45%,transparent_72%)] blur-2xl"
      />

      {/* Full-Screen 3D Door Zoom-Through Overlay */}
      <AnimatePresence>
        {zoomingDoor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[999999] pointer-events-none flex items-center justify-center bg-black/55 backdrop-blur-sm overflow-hidden"
          >
            <motion.div
              initial={{ scale: 0.42, opacity: 0.88, borderRadius: '10px' }}
              animate={{ scale: 6.4, opacity: 1, borderRadius: '0px' }}
              transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
              className={`w-[320px] h-[465px] flex items-center justify-center shadow-2xl ${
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

      <div className="relative z-10 w-layout-blockcontainer container-large w-container">
        <div className="text-center max-w-[44rem] mx-auto mb-12 md:mb-16">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffc5ec] mb-3">
            {t.doors.kicker}
          </div>
          <h2 className="section-title-48 text-white">{t.doors.heading}</h2>
          <p className="p3-16-regular text-[#b9c2d4] mt-3 max-w-[36rem] mx-auto">
            {t.doors.subheading}
          </p>
        </div>

        <div className="relative max-w-[820px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-14 items-end">
            <ArchitecturalDoor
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

            <ArchitecturalDoor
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
      </div>
    </section>
  );
}
