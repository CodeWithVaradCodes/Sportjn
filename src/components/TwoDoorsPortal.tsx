import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export type PortalRoute = '/' | '/for-creators' | '/for-brands';

interface TwoDoorsPortalProps {
  onNavigate: (route: PortalRoute) => void;
}

type DoorId = 'creators' | 'brands';

interface DoorConfig {
  id: DoorId;
  route: PortalRoute;
  plaqueTitle: string;
  title: string;
  subtitle: string;
  bullets: string[];
  slabGradient: string;
  frameColor: string;
}

export function TwoDoorsPortal({ onNavigate }: TwoDoorsPortalProps) {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [hoveredDoor, setHoveredDoor] = useState<DoorId | null>(null);
  const [openingDoor, setOpeningDoor] = useState<DoorId | null>(null);
  const [zoomingDoor, setZoomingDoor] = useState<DoorId | null>(null);

  const doors: DoorConfig[] = [
    {
      id: 'creators',
      route: '/for-creators',
      plaqueTitle: t.doors.door1Title,
      title: t.doors.door1Title,
      subtitle: t.doors.door1Subtitle,
      bullets: [
        'Proactive outbound pitching to Nordic & EU brands',
        '+65% avg Year-1 contract value & fee negotiation',
        'Category exclusivity & full usage-rights review',
        'Briefs built around your show & training calendar',
      ],
      slabGradient: 'from-[#8f5074] via-[#763e5f] to-[#562b45]',
      frameColor: 'border-[#3d4f55] bg-[#2e3b40]',
    },
    {
      id: 'brands',
      route: '/for-brands',
      plaqueTitle: t.doors.door2Title,
      title: t.doors.door2Title,
      subtitle: t.doors.door2Subtitle,
      bullets: [
        '2–3 business day curated rider & creator shortlist',
        '100% horse-savvy models safe & calm on set',
        '4.8% avg engagement rate & 3.9x drop ROAS',
        'All-weather 9:16 UGC bundles ready in 10–14 days',
      ],
      slabGradient: 'from-[#4f5878] via-[#3c4562] to-[#282f46]',
      frameColor: 'border-[#3d4f55] bg-[#2e3b40]',
    },
  ];

  const handleEnterDoor = (door: DoorConfig) => {
    if (openingDoor) return;
    setOpeningDoor(door.id);

    if (prefersReduced) {
      onNavigate(door.route);
      setOpeningDoor(null);
      return;
    }

    // 1. Door swings open deeply into dark room (0 - 420ms)
    // 2. Smoothly zoom camera directly inside that doorway (380ms - 940ms)
    window.setTimeout(() => {
      setZoomingDoor(door.id);
    }, 380);

    window.setTimeout(() => {
      onNavigate(door.route);
      setZoomingDoor(null);
      setOpeningDoor(null);
      setHoveredDoor(null);
    }, 950);
  };

  const activeHoverConfig = doors.find((d) => d.id === hoveredDoor) ?? null;

  return (
    <section
      id="collaboration"
      className="relative bg-gradient-to-b from-[#202b30] via-[#1c262b] to-[#172024] text-white pt-16 sm:pt-20 md:pt-24 pb-0 overflow-hidden"
    >
      {/* Subtle architectural overhead wall light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[54rem] h-[24rem] rounded-full bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.09),transparent_70%)]"
      />

      {/* Full-Screen Zoom Inside Open Dark Arched Doorway */}
      <AnimatePresence>
        {zoomingDoor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[999999] pointer-events-none flex items-center justify-center bg-[#090d11]/85 backdrop-blur-xs overflow-hidden"
          >
            <motion.div
              initial={{ scale: 0.45, borderRadius: '180px 180px 0px 0px', opacity: 0.92 }}
              animate={{ scale: 6.5, borderRadius: '0px', opacity: 1 }}
              transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
              className="w-[240px] h-[390px] bg-[#090d11] shadow-[0_0_90px_rgba(0,0,0,0.95)] flex items-center justify-center border border-white/10"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 w-layout-blockcontainer container-large w-container px-[5%]">
        {/* Section Title Matching Video */}
        <div className="text-center max-w-[44rem] mx-auto mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-[3.1rem] font-semibold tracking-tight text-white leading-[1.1]">
            {t.doors.heading}
          </h2>
        </div>

        {/* Arched Fluted Doors Stage — Clean 2-door portal on mobile, tablet, and desktop */}
        <div className="relative max-w-[960px] mx-auto flex flex-row items-end justify-center gap-3.5 sm:gap-8 md:gap-12 pt-2">
          {doors.map((door) => {
            const isHovered = hoveredDoor === door.id && !openingDoor;
            const isOpening = openingDoor === door.id;
            const isZooming = zoomingDoor === door.id;
            const otherIsFocused =
              (hoveredDoor !== null && hoveredDoor !== door.id && !openingDoor) ||
              (openingDoor !== null && openingDoor !== door.id);

            // Closed = 0deg, Hover = -14deg (cracked ajar showing threshold), Click/Open = -82deg (wide open inside)
            const doorRotateY = isOpening ? -82 : isHovered ? -14 : 0;

            return (
              <motion.div
                key={door.id}
                animate={{
                  opacity: otherIsFocused ? 0.1 : 1,
                  scale: isZooming ? 1.38 : otherIsFocused ? 0.96 : 1,
                }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => {
                  if (!openingDoor) setHoveredDoor(door.id);
                }}
                onMouseLeave={() => {
                  if (!openingDoor) {
                    setHoveredDoor((prev) => (prev === door.id ? null : prev));
                  }
                }}
                className="relative flex items-end justify-center shrink-0"
              >
                <button
                  type="button"
                  onClick={() => handleEnterDoor(door)}
                  aria-label={`${door.title} — Click to enter`}
                  className={`group relative w-[152px] sm:w-[215px] md:w-[240px] h-[256px] sm:h-[355px] md:h-[390px] rounded-t-[130px] rounded-b-[2px] p-[7px] sm:p-[9px] pb-0 border-x-[4px] sm:border-x-[5px] border-t-[4px] sm:border-t-[5px] border-b-0 ${door.frameColor} shadow-[0_24px_60px_rgba(0,0,0,0.45)] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffc5ec] text-left`}
                  style={{ perspective: '1300px' }}
                >
                  {/* Deep Dark Architectural Room Void Behind the Door */}
                  <div className="relative w-full h-full rounded-t-[122px] bg-[#080c10] overflow-hidden shadow-[inset_0_0_32px_rgba(0,0,0,0.95)]">
                    {/* Hinged Arched Fluted Door Slab */}
                    <motion.div
                      animate={
                        prefersReduced
                          ? { opacity: isOpening ? 0 : 1 }
                          : { rotateY: doorRotateY }
                      }
                      transition={{
                        duration: isOpening ? 0.45 : 0.3,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{
                        transformOrigin: 'left center',
                        transformStyle: 'preserve-3d',
                      }}
                      className={`relative z-10 w-full h-full rounded-t-[122px] bg-gradient-to-b ${door.slabGradient} border border-white/15 shadow-[inset_0_2px_8px_rgba(255,255,255,0.22),6px_0_20px_rgba(0,0,0,0.45)] flex flex-col items-center`}
                    >
                      {/* Vertical Fluted Ribbing Texture Matching Video Doors */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-t-[122px] opacity-40"
                        style={{
                          backgroundImage:
                            'repeating-linear-gradient(90deg, rgba(0,0,0,0.28) 0px, rgba(0,0,0,0.28) 2px, rgba(255,255,255,0.08) 2px, rgba(255,255,255,0.08) 7px)',
                        }}
                      />

                      {/* Glossy Gold Brass Nameplate Plaque */}
                      <div className="relative z-10 mt-[48px] sm:mt-[82px] w-[76%] sm:w-[72%] py-1.5 sm:py-2 px-1.5 sm:px-2 rounded-[3px] bg-gradient-to-r from-[#caa044] via-[#f5de8a] to-[#b98a2e] border border-[#fae9a8]/80 shadow-[0_3px_10px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.75)] text-center">
                        <span className="block text-[9px] sm:text-[11px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#2b2009] truncate">
                          {door.plaqueTitle}
                        </span>
                      </div>

                      {/* Pill Button ("Click to enter") ONLY Visible on Hover (like Screenshot _4F9...) */}
                      <AnimatePresence>
                        {isHovered && !isOpening && (
                          <motion.div
                            initial={{ opacity: 0, y: -4, scale: 0.94 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -4, scale: 0.94 }}
                            transition={{ duration: 0.18 }}
                            className="relative z-20 mt-3 px-4 py-1.5 rounded-full bg-white text-[#14171d] text-[11px] font-semibold shadow-[0_8px_20px_rgba(0,0,0,0.35)] whitespace-nowrap"
                          >
                            Click to enter
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Classic Gold Horizontal Lever Handle + Keyhole Plate */}
                      <div
                        aria-hidden="true"
                        className="absolute right-4 sm:right-5 top-[56%] flex flex-col items-end"
                      >
                        <div className="flex items-center">
                          <span className="w-7 h-2 rounded-full bg-gradient-to-b from-[#fae7a0] via-[#d7ab4b] to-[#8f671c] shadow-[0_2px_5px_rgba(0,0,0,0.45)] -mr-2 z-10 origin-right transition-transform duration-300 group-hover:rotate-[-10deg]" />
                          <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#fae7a0] to-[#9b7120] border border-[#fff2bd]/60 shadow" />
                        </div>
                        <span className="mt-1.5 mr-[3px] w-2.5 h-4 rounded-full bg-gradient-to-b from-[#f3d986] to-[#9b7120] flex items-center justify-center shadow">
                          <span className="w-[2.5px] h-2 rounded-full bg-[#1e180c]" />
                        </span>
                      </div>
                    </motion.div>
                  </div>
                </button>
              </motion.div>
            );
          })}

          {/* Hover-Only Details Overlay occupying opposite ghosted side (no shift under mouse) */}
          <AnimatePresence>
            {activeHoverConfig && !openingDoor && (
              <motion.div
                key={activeHoverConfig.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className={`hidden md:flex flex-col justify-center pointer-events-none md:absolute md:top-1/2 md:-translate-y-1/2 z-20 md:w-[300px] lg:w-[340px] ${
                  activeHoverConfig.id === 'creators'
                    ? 'md:left-[calc(50%+15px)]'
                    : 'md:right-[calc(50%+15px)]'
                }`}
              >
                <h3 className="text-2xl font-semibold text-white tracking-tight">
                  {activeHoverConfig.title}
                </h3>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#b4c3c9] mt-1.5 leading-relaxed">
                  {activeHoverConfig.subtitle}
                </p>
                <ul className="mt-4 space-y-2.5 list-none p-0 m-0">
                  {activeHoverConfig.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-xs lg:text-[13px] text-[#edf2f4] leading-snug"
                    >
                      <span className="w-4 h-4 rounded-full bg-white/15 border border-white/30 flex items-center justify-center shrink-0 mt-0.5 text-[#ffc5ec]">
                        <Check className="w-2.5 h-2.5 stroke-[2.6]" />
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Sculpted Architectural Baseboard Strip Flush Underneath Doors */}
      <div
        aria-hidden="true"
        className="relative z-10 w-full h-4 bg-gradient-to-b from-[#334147] via-[#253136] to-[#131b1f] border-t border-white/15 shadow-[0_-4px_16px_rgba(0,0,0,0.4)]"
      />
    </section>
  );
}
