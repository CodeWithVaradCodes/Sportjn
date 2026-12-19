import { useEffect, useRef, useState } from 'react';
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
  edgeColor: string;
  frameColor: string;
  roomGlow: string;
  roomBg: string;
}

interface ActiveFlySequence {
  doorId: DoorId;
  route: PortalRoute;
  initialAngle: number;
  wallTop: number;
  wallLeft: number;
  wallWidth: number;
  wallHeight: number;
  doorCenterX: number;
  doorCenterY: number;
  vw: number;
  vh: number;
  phase: 'open' | 'zoom';
}

function DoorUnit({
  door,
  isHovered,
  isOpening,
  isDimmed,
  initialRotateY,
  prefersReduced,
  interactive,
  btnRef,
  onEnter,
  onHoverStart,
  onHoverEnd,
}: {
  door: DoorConfig;
  isHovered: boolean;
  isOpening: boolean;
  isDimmed: boolean;
  initialRotateY?: number;
  prefersReduced: boolean | null;
  interactive: boolean;
  btnRef?: (el: HTMLButtonElement | null) => void;
  onEnter?: () => void;
  onHoverStart?: () => void;
  onHoverEnd?: () => void;
}) {
  // Positive rotateY with left-hinge swings the handle side INWARD (-Z, deep into the dark doorway)
  const doorRotateY = isOpening ? 84 : isHovered ? 20 : 0;

  return (
    <motion.div
      animate={{
        opacity: isDimmed ? 0.12 : 1,
        scale: isDimmed ? 0.96 : 1,
      }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className="relative flex items-end justify-center shrink-0"
    >
      <button
        ref={btnRef}
        type="button"
        disabled={!interactive}
        onClick={onEnter}
        aria-label={`${door.title} — Click to enter`}
        className={`group relative w-[152px] sm:w-[215px] md:w-[240px] h-[256px] sm:h-[355px] md:h-[390px] rounded-t-[130px] rounded-b-[2px] p-[7px] sm:p-[9px] pb-0 border-x-[4px] sm:border-x-[5px] border-t-[4px] sm:border-t-[5px] border-b-0 ${door.frameColor} shadow-[0_24px_60px_rgba(0,0,0,0.45)] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffc5ec] text-left`}
        style={{ perspective: '850px', transformStyle: 'preserve-3d' }}
      >
        {/* LAYER 1 (Deep Interior Architectural Room Behind Door — Clipped cleanly to arch) */}
        <div
          aria-hidden="true"
          className="relative w-full h-full rounded-t-[122px]"
          style={{ perspective: '850px', transformStyle: 'preserve-3d' }}
        >
          {/* Recessed Dark Room Backdrop */}
          <div
            className="absolute inset-0 rounded-t-[122px] overflow-hidden shadow-[inset_0_16px_44px_rgba(0,0,0,0.95)]"
            style={{ backgroundColor: door.roomBg }}
          >
            {/* Left & Right 3D Architectural Inner Doorframe Walls / Perspective Jamb */}
            <div
              className="absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-[#27343a]/90 via-[#151d21]/70 to-transparent"
            />
            <div
              className="absolute inset-y-0 right-0 w-9 bg-gradient-to-l from-[#27343a]/90 via-[#131a1f]/75 to-transparent"
            />

            {/* Interior Ambient Depth Glow & Horizon */}
            <motion.div
              initial={initialRotateY !== undefined ? { opacity: initialRotateY > 0 ? 0.55 : 0.15 } : false}
              animate={{ opacity: isOpening ? 1 : isHovered ? 0.55 : 0.15 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `radial-gradient(ellipse at 50% 42%, ${door.roomGlow} 0%, rgba(10,14,19,0.9) 58%, #05070a 100%)`,
              }}
            />

            {/* Subtle Interior Perspective Threshold Line & Floor Depth */}
            <motion.div
              initial={initialRotateY !== undefined ? { opacity: initialRotateY > 0 ? 0.35 : 0 } : false}
              animate={{ opacity: isOpening ? 0.85 : isHovered ? 0.35 : 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white/10 via-white/[0.03] to-transparent pointer-events-none"
            />
          </div>

          {/* LAYER 2 (True 3D Hinged Fluted Door Slab — NO overflow-hidden parent blocking 3D foreshortening!) */}
          <motion.div
            initial={
              prefersReduced
                ? false
                : initialRotateY !== undefined
                ? { rotateY: initialRotateY }
                : false
            }
            animate={
              prefersReduced
                ? { opacity: isOpening ? 0.05 : 1 }
                : { rotateY: doorRotateY }
            }
            transition={{
              duration: isOpening ? 0.52 : 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              transformOrigin: 'left center',
              transformStyle: 'preserve-3d',
            }}
            className={`relative z-10 w-full h-full rounded-t-[122px] bg-gradient-to-b ${door.slabGradient} border border-white/15 shadow-[inset_0_2px_8px_rgba(255,255,255,0.22),8px_0_24px_rgba(0,0,0,0.55)] flex flex-col items-center`}
          >
            {/* Dynamic Interior Turn Shadow (darkens slab realistically as it swings 84deg into the room) */}
            <motion.div
              aria-hidden="true"
              initial={initialRotateY !== undefined ? { opacity: initialRotateY > 0 ? 0.14 : 0 } : false}
              animate={{ opacity: isOpening ? 0.52 : isHovered ? 0.14 : 0 }}
              transition={{ duration: 0.45 }}
              className="pointer-events-none absolute inset-0 rounded-t-[122px] bg-gradient-to-l from-black/75 via-black/35 to-transparent z-[1]"
            />

            {/* Vertical Fluted Ribbing Texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-t-[122px] opacity-40"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, rgba(0,0,0,0.28) 0px, rgba(0,0,0,0.28) 2px, rgba(255,255,255,0.08) 2px, rgba(255,255,255,0.08) 7px)',
              }}
            />

            {/* 3D Right Door-Slab Edge Thickness (visible when swinging inward!) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-[62px] sm:top-[82px] bottom-0 w-[12px]"
              style={{
                backgroundColor: door.edgeColor,
                transformOrigin: 'right center',
                transform: 'rotateY(-90deg)',
                boxShadow: 'inset 0 0 6px rgba(0,0,0,0.55)',
              }}
            />

            {/* Glossy Gold Brass Nameplate Plaque */}
            <div className="relative z-10 mt-[48px] sm:mt-[82px] w-[76%] sm:w-[72%] py-1.5 sm:py-2 px-1.5 sm:px-2 rounded-[3px] bg-gradient-to-r from-[#caa044] via-[#f5de8a] to-[#b98a2e] border border-[#fae9a8]/80 shadow-[0_3px_10px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.75)] text-center">
              <span className="block text-[9px] sm:text-[11px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#2b2009] truncate">
                {door.plaqueTitle}
              </span>
            </div>

            {/* "Click to enter" Pill — Strictly visible on hover before clicking */}
            <AnimatePresence>
              {isHovered && !isOpening && (
                <motion.div
                  initial={{ opacity: 0, y: -4, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.94 }}
                  transition={{ duration: 0.16 }}
                  className="relative z-20 mt-3 px-4 py-1.5 rounded-full bg-white text-[#14171d] text-[11px] font-semibold shadow-[0_8px_20px_rgba(0,0,0,0.35)] whitespace-nowrap"
                >
                  Click to enter
                </motion.div>
              )}
            </AnimatePresence>

            {/* Classic Gold Horizontal Lever Handle + Keyhole Plate */}
            <div
              aria-hidden="true"
              className="relative z-10 w-full flex-1 pointer-events-none"
            >
              <div className="absolute right-3.5 sm:right-5 top-[42%] flex flex-col items-end">
                <div className="flex items-center">
                  <motion.span
                    initial={initialRotateY !== undefined ? { rotate: initialRotateY > 0 ? -11 : 0 } : false}
                    animate={{ rotate: isOpening ? -18 : isHovered ? -11 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="w-6 sm:w-7 h-2 rounded-full bg-gradient-to-b from-[#fae7a0] via-[#d7ab4b] to-[#8f671c] shadow-[0_2px_5px_rgba(0,0,0,0.45)] -mr-2 z-10 origin-right"
                  />
                  <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#fae7a0] to-[#9b7120] border border-[#fff2bd]/60 shadow" />
                </div>
                <span className="mt-1.5 mr-[3px] w-2.5 h-4 rounded-full bg-gradient-to-b from-[#f3d986] to-[#9b7120] flex items-center justify-center shadow">
                  <span className="w-[2.5px] h-2 rounded-full bg-[#1e180c]" />
                </span>
              </div>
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
  const wallRef = useRef<HTMLElement | null>(null);
  const doorBtnRefs = useRef<Record<DoorId, HTMLButtonElement | null>>({
    creators: null,
    brands: null,
  });

  const [hoveredDoor, setHoveredDoor] = useState<DoorId | null>(null);
  const [flySeq, setFlySeq] = useState<ActiveFlySequence | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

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
      edgeColor: '#431f35',
      frameColor: 'border-[#3d4f55] bg-[#2e3b40]',
      roomGlow: 'rgba(255, 197, 236, 0.24)',
      roomBg: '#111319',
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
      edgeColor: '#21273b',
      frameColor: 'border-[#3d4f55] bg-[#2e3b40]',
      roomGlow: 'rgba(179, 190, 235, 0.24)',
      roomBg: '#141b29',
    },
  ];

  const handleEnterDoor = (door: DoorConfig) => {
    if (flySeq) return;

    if (prefersReduced) {
      onNavigate(door.route);
      return;
    }

    const wallEl = wallRef.current;
    const doorEl = doorBtnRefs.current[door.id];
    if (!wallEl || !doorEl) {
      onNavigate(door.route);
      return;
    }

    const wRect = wallEl.getBoundingClientRect();
    const dRect = doorEl.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // 1. Freeze exact current geometry into full-viewport camera portal & swing door wide inward (+84deg)
    const startAngle = hoveredDoor === door.id ? 20 : 0;
    setHoveredDoor(null);
    setFlySeq({
      doorId: door.id,
      route: door.route,
      initialAngle: startAngle,
      wallTop: wRect.top,
      wallLeft: wRect.left,
      wallWidth: wRect.width,
      wallHeight: wRect.height,
      doorCenterX: dRect.left + dRect.width / 2,
      doorCenterY: dRect.top + dRect.height * 0.54,
      vw,
      vh,
      phase: 'open',
    });

    // 2. Once door swings open inside (~460ms), zoom our ENTIRE viewport straight into that doorway!
    const tZoom = window.setTimeout(() => {
      setFlySeq((prev) => (prev ? { ...prev, phase: 'zoom' } : null));
    }, 460);

    // 3. Navigate once the camera has entered deep inside the dark room
    const tNav = window.setTimeout(() => {
      onNavigate(door.route);
      setFlySeq(null);
    }, 1180);

    timersRef.current.push(tZoom, tNav);
  };

  const activeHoverConfig = doors.find((d) => d.id === hoveredDoor) ?? null;
  const activeFlyDoor = flySeq ? doors.find((d) => d.id === flySeq.doorId) : null;

  return (
    <section
      ref={wallRef}
      id="collaboration"
      className="relative bg-gradient-to-b from-[#202b30] via-[#1c262b] to-[#172024] text-white pt-16 sm:pt-20 md:pt-24 pb-0 overflow-hidden"
    >
      {/* Subtle architectural overhead wall light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[54rem] h-[24rem] rounded-full bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.09),transparent_70%)]"
      />

      {/* FULL-VIEWPORT 3D CAMERA FLY-THROUGH OVERLAY (renders seamlessly from clicked screen position) */}
      <AnimatePresence>
        {flySeq && activeFlyDoor && (
          <div
            aria-hidden="true"
            className="fixed inset-0 z-[999999] overflow-hidden"
            style={{ backgroundColor: activeFlyDoor.roomBg }}
          >
            {/* Dark Fade-In Backing so edges passing viewport during zoom stay atmospheric */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: flySeq.phase === 'zoom' ? 1 : 0.96 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to bottom, #1b2429, ${activeFlyDoor.roomBg})`,
              }}
            />

            {/* Whole Architectural Wall & Doors Scene transformed around exact clicked door center */}
            <motion.div
              initial={{ x: 0, y: 0, scale: 1 }}
              animate={
                flySeq.phase === 'zoom'
                  ? {
                      x: flySeq.vw / 2 - flySeq.doorCenterX,
                      y: flySeq.vh / 2 - flySeq.doorCenterY,
                      scale: 7.4,
                    }
                  : {
                      x: (flySeq.vw / 2 - flySeq.doorCenterX) * 0.14,
                      y: (flySeq.vh / 2 - flySeq.doorCenterY) * 0.14,
                      scale: 1.09,
                    }
              }
              transition={{
                duration: flySeq.phase === 'zoom' ? 0.68 : 0.44,
                ease: flySeq.phase === 'zoom' ? [0.28, 0, 0.22, 1] : [0.16, 1, 0.3, 1],
              }}
              style={{
                transformOrigin: `${flySeq.doorCenterX}px ${flySeq.doorCenterY}px`,
                willChange: 'transform',
              }}
              className="fixed inset-0 pointer-events-none"
            >
              {/* Positioned pixel-for-pixel over the original wall section */}
              <div
                style={{
                  position: 'absolute',
                  top: flySeq.wallTop,
                  left: flySeq.wallLeft,
                  width: flySeq.wallWidth,
                  height: flySeq.wallHeight,
                }}
                className="bg-gradient-to-b from-[#202b30] via-[#1c262b] to-[#172024] pt-16 sm:pt-20 md:pt-24 flex flex-col justify-between"
              >
                <div className="relative z-10 w-layout-blockcontainer container-large w-container px-[5%]">
                  <div className="text-center max-w-[44rem] mx-auto mb-10 sm:mb-14">
                    <h2 className="text-3xl sm:text-4xl md:text-[3.1rem] font-semibold tracking-tight text-white leading-[1.1]">
                      {t.doors.heading}
                    </h2>
                  </div>

                  <div className="relative max-w-[960px] mx-auto flex flex-row items-end justify-center gap-3.5 sm:gap-8 md:gap-12 pt-2">
                    {doors.map((d) => (
                      <DoorUnit
                        key={d.id}
                        door={d}
                        isHovered={false}
                        isOpening={d.id === flySeq.doorId}
                        isDimmed={d.id !== flySeq.doorId}
                        initialRotateY={d.id === flySeq.doorId ? flySeq.initialAngle : 0}
                        prefersReduced={prefersReduced}
                        interactive={false}
                      />
                    ))}
                  </div>
                </div>

                <div className="relative z-10 w-full h-4 bg-gradient-to-b from-[#334147] via-[#253136] to-[#131b1f] border-t border-white/15 shadow-[0_-4px_16px_rgba(0,0,0,0.4)]" />
              </div>
            </motion.div>

            {/* Smooth Destination Atmosphere Crossfade at deepest point inside the doorway */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: flySeq.phase === 'zoom' ? 1 : 0 }}
              transition={{ duration: 0.34, delay: 0.38, ease: 'easeIn' }}
              className="pointer-events-none absolute inset-0"
              style={{ backgroundColor: activeFlyDoor.roomBg }}
            />
          </div>
        )}
      </AnimatePresence>

      <div className="relative z-10 w-layout-blockcontainer container-large w-container px-[5%]">
        {/* Section Title */}
        <div className="text-center max-w-[44rem] mx-auto mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-[3.1rem] font-semibold tracking-tight text-white leading-[1.1]">
            {t.doors.heading}
          </h2>
        </div>

        {/* Arched Fluted Doors Stage */}
        <div className="relative max-w-[960px] mx-auto flex flex-row items-end justify-center gap-3.5 sm:gap-8 md:gap-12 pt-2">
          {doors.map((door) => {
            const isHovered = hoveredDoor === door.id && !flySeq;
            const isOpening = flySeq?.doorId === door.id;
            const otherIsFocused =
              (hoveredDoor !== null && hoveredDoor !== door.id && !flySeq) ||
              (flySeq !== null && flySeq.doorId !== door.id);

            return (
              <DoorUnit
                key={door.id}
                door={door}
                isHovered={isHovered}
                isOpening={isOpening}
                isDimmed={otherIsFocused}
                prefersReduced={prefersReduced}
                interactive={!flySeq}
                btnRef={(el) => {
                  doorBtnRefs.current[door.id] = el;
                }}
                onEnter={() => handleEnterDoor(door)}
                onHoverStart={() => {
                  if (!flySeq) setHoveredDoor(door.id);
                }}
                onHoverEnd={() => {
                  if (!flySeq) {
                    setHoveredDoor((prev) => (prev === door.id ? null : prev));
                  }
                }}
              />
            );
          })}

          {/* Hover-Only Details Overlay occupying opposite ghosted side (no shift under cursor) */}
          <AnimatePresence>
            {activeHoverConfig && !flySeq && (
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
