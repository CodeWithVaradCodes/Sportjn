import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import { AppRoute } from './Footer';

interface Custom404PageProps {
  onNavigate: (route: AppRoute) => void;
}

export function Custom404Page({ onNavigate }: Custom404PageProps) {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLElement | null>(null);
  const blobRef = useRef<HTMLDivElement | null>(null);
  const [isDraggingBlob, setIsDraggingBlob] = useState(false);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (isDraggingBlob || prefersReduced) return;
    const onMove = (e: MouseEvent) => {
      const rect = blobRef.current?.getBoundingClientRect();
      if (!rect) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const maxOffset = 4;
      const factor = Math.min(1, dist / 140);
      setGaze({
        x: (dx / dist) * maxOffset * factor,
        y: (dy / dist) * maxOffset * factor,
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [isDraggingBlob, prefersReduced]);

  const quickLinks: { title: string; subtitle: string; route: AppRoute; highlight?: boolean }[] = [
    {
      title: t.nav.home,
      subtitle: t.page404.homeDesc,
      route: '/',
      highlight: true,
    },
    {
      title: t.nav.about,
      subtitle: t.page404.aboutDesc,
      route: '/about',
    },
    {
      title: t.footer.links.forCreators,
      subtitle: t.page404.creatorsDesc,
      route: '/for-creators',
    },
    {
      title: t.footer.links.forBrands,
      subtitle: t.page404.brandsDesc,
      route: '/for-brands',
    },
  ];

  return (
    <section
      ref={stageRef}
      aria-label="404 Page Not Found"
      className="relative min-h-screen bg-[#0a0a0c] text-white pt-28 pb-16 px-[4%] md:px-[5%] flex items-center justify-center overflow-hidden"
    >
      {/* Background 404 Content — Blurs smoothly whenever user drags the blue blob mascot */}
      <div
        className={`relative z-10 w-full max-w-[1280px] mx-auto transition-all duration-300 ${
          isDraggingBlob ? 'blur-[6px] brightness-75 scale-[0.99]' : 'blur-0 brightness-100 scale-100'
        }`}
      >
        {/* Subtle warm radial corner glow matching composition */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -bottom-24 -left-24 w-[40rem] h-[36rem] rounded-full bg-[radial-gradient(circle,rgba(255,94,91,0.22)_0%,rgba(211,145,189,0.08)_45%,transparent_72%)] blur-2xl"
        />

        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* LEFT GIANT "4" WITH TOP-LEFT CORAL ARROW */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex lg:col-span-4 relative items-center justify-center select-none"
          >
            <div className="relative w-full h-[520px] flex items-center justify-center">
              <svg viewBox="0 0 230 300" className="w-full h-full max-h-[520px] fill-white" aria-hidden="true">
                <rect x="14" y="10" width="54" height="190" rx="14" />
                <rect x="14" y="152" width="198" height="52" rx="14" />
                <rect x="142" y="10" width="54" height="280" rx="14" />
              </svg>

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
            className="col-span-1 lg:col-span-4 bg-white text-[#141416] rounded-[28px] md:rounded-[34px] p-6 sm:p-7 md:p-8 shadow-[0_32px_90px_rgba(0,0,0,0.65)] flex flex-col justify-between min-h-[460px] md:min-h-[520px]"
          >
            <div className="text-center pt-1">
              <div className="text-sm font-medium tracking-wider text-[#2c2c34]">
                {t.page404.eyebrow}
              </div>
              <h1 className="mt-2.5 text-[1.85rem] md:text-[2.25rem] font-semibold tracking-tight leading-[1.08] text-[#111319]">
                {t.page404.heading}
              </h1>
              <p className="mt-2.5 text-xs md:text-sm text-[#6b7280] leading-relaxed max-w-[18rem] mx-auto">
                {t.page404.subtext}
              </p>
            </div>

            <div className="mt-6 space-y-2.5">
              {quickLinks.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className="group w-full text-left rounded-2xl bg-[#f3f4f6] hover:bg-[#eceef2] border border-black/5 px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 cursor-pointer transition-all"
                >
                  <div className="min-w-0">
                    <div
                      className={`text-sm sm:text-base font-semibold transition-colors ${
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
            <div className="relative w-full h-[520px] flex items-center justify-center">
              <svg viewBox="0 0 230 300" className="w-full h-full max-h-[520px] fill-white" aria-hidden="true">
                <rect x="14" y="10" width="54" height="190" rx="14" />
                <rect x="14" y="152" width="198" height="52" rx="14" />
                <rect x="142" y="10" width="54" height="280" rx="14" />
              </svg>

              <motion.svg
                animate={prefersReduced ? undefined : { x: [0, -5, 0], y: [0, -5, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                viewBox="0 0 96 96"
                className="w-24 h-24 absolute bottom-6 left-10"
                aria-hidden="true"
              >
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
      </div>

      {/* Interactive Draggable Blue Blob Mascot — Stays Razor-Sharp & Scared Looking Down When Dragged */}
      <motion.div
        ref={blobRef}
        drag
        dragConstraints={stageRef}
        dragElastic={0.18}
        dragMomentum={true}
        onDragStart={() => setIsDraggingBlob(true)}
        onDragEnd={() => setIsDraggingBlob(false)}
        whileHover={{ scale: 1.07 }}
        whileDrag={{ scale: 1.15 }}
        className="fixed bottom-8 right-6 sm:bottom-12 sm:right-12 lg:right-20 z-50 cursor-grab active:cursor-grabbing select-none touch-none"
      >
        <motion.div
          animate={
            isDraggingBlob
              ? { rotate: [-4, 4, -3, 3, 0], scaleY: [1.06, 0.96, 1.04] }
              : { y: [0, -7, 0] }
          }
          transition={
            isDraggingBlob
              ? { duration: 0.35, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
          }
          className="relative flex flex-col items-center"
        >
          {/* Animated little sparks & scared sweat droplet when picked up & dragged */}
          <AnimatePresence>
            {isDraggingBlob && (
              <>
                <motion.span
                  initial={{ opacity: 0, scale: 0.4, y: 4 }}
                  animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.25, 0.8], y: -6 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, repeat: Infinity }}
                  className="absolute -top-5 -left-3 w-3 h-3 rounded-full bg-[#7dd3fc] blur-[1px] shadow-[0_0_12px_#38bdf8]"
                />
                <motion.span
                  initial={{ opacity: 0, scale: 0.4, y: 4 }}
                  animate={{ opacity: [0.4, 1, 0.4], scale: [0.8, 1.2, 0.8], y: -8 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, repeat: Infinity, delay: 0.15 }}
                  className="absolute -top-4 -right-3 w-2.5 h-3.5 rounded-full bg-[#bae6fd] shadow-[0_0_10px_#60a5fa]"
                />
              </>
            )}
          </AnimatePresence>

          {/* Main Glossy Blue Blob Sphere */}
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#93c5fd] via-[#3b82f6] to-[#1d4ed8] border-2 border-[#bfdbfe]/85 shadow-[0_20px_50px_rgba(37,99,235,0.55),inset_0_5px_12px_rgba(255,255,255,0.7)] flex flex-col items-center justify-center">
            {/* Specular gloss highlight */}
            <span className="pointer-events-none absolute top-2.5 left-4 w-5 h-2.5 rounded-full bg-white/55 rotate-[-24deg]" />

            {/* Eyebrows (raised worried arcs when dragged) */}
            <div className="flex items-center justify-center gap-3.5 mb-0.5">
              <span
                className={`w-3.5 h-[2px] rounded-full bg-[#0f172a]/70 transition-transform duration-150 ${
                  isDraggingBlob ? '-rotate-18 -translate-y-0.5' : 'rotate-0 opacity-0'
                }`}
              />
              <span
                className={`w-3.5 h-[2px] rounded-full bg-[#0f172a]/70 transition-transform duration-150 ${
                  isDraggingBlob ? 'rotate-18 -translate-y-0.5' : 'rotate-0 opacity-0'
                }`}
              />
            </div>

            {/* Expressive Eyes — Look Down Scared when dragged, smoothly track cursor when idle */}
            <div className="flex items-center justify-center gap-2.5">
              {[0, 1].map((eye) => (
                <div
                  key={eye}
                  className={`rounded-full bg-white shadow-inner flex items-center justify-center overflow-hidden transition-all duration-150 ${
                    isDraggingBlob ? 'w-[20px] h-[22px]' : 'w-[17px] h-[17px]'
                  }`}
                >
                  <motion.span
                    animate={
                      isDraggingBlob
                        ? { x: [0, -1, 1, 0], y: 5.5 }
                        : { x: gaze.x, y: gaze.y }
                    }
                    transition={
                      isDraggingBlob
                        ? { duration: 0.28, repeat: Infinity }
                        : { duration: 0.08, ease: 'linear' }
                    }
                    className={`rounded-full bg-[#0b1120] ${
                      isDraggingBlob ? 'w-[6px] h-[6px]' : 'w-[8px] h-[8px]'
                    }`}
                  />
                </div>
              ))}
            </div>

            {/* Cute Scared Open "O" Mouth when dragged, soft smile when idle */}
            <div className="mt-1.5 flex items-center justify-center h-3.5">
              {isDraggingBlob ? (
                <motion.span
                  animate={{ scale: [0.95, 1.18, 0.95] }}
                  transition={{ duration: 0.25, repeat: Infinity }}
                  className="w-3 h-3.5 rounded-full bg-[#0f172a] border border-white/25"
                />
              ) : (
                <span className="w-3.5 h-1.5 rounded-b-full border-b-2 border-[#0f172a]/80" />
              )}
            </div>
          </div>

          <span className="mt-2 px-2.5 py-0.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[10px] font-medium text-white/85 whitespace-nowrap">
            {isDraggingBlob ? 'Put me down!' : 'Drag me around'}
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
