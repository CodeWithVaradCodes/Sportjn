import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bookmark,
  Heart,
  Home,
  MessageCircle,
  PlusSquare,
  Search,
  Send,
  ShoppingBag,
  TrendingUp,
  User,
} from 'lucide-react';
import { MP_ASSETS } from '../data/metapicExactData';
import { useLanguage } from '../i18n/LanguageContext';

export type FeedStage = 'splash' | 'skeleton' | 'brand' | 'metrics';

interface CountUpProps {
  target: number;
  active: boolean;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

function CountUpValue({
  target,
  active,
  prefix = '',
  suffix = '',
  decimals = 0,
}: CountUpProps) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) {
      setValue(0);
      return;
    }
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    let frame = 0;
    const duration = 950;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      }
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [active, target]);

  const formatted =
    decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value)
          .toString()
          .replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  return (
    <span className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

interface FeedMetric {
  id: string;
  label: string;
  target: number;
  decimals: number;
  prefix?: string;
  suffix?: string;
  delta: string;
  barWidth: string;
  accent: string;
  bgTint: string;
  side: string;
}

const FEED_METRICS: FeedMetric[] = [
  {
    id: 'engagement',
    label: 'Avg Engagement',
    target: 4.8,
    decimals: 1,
    suffix: '%',
    delta: '6.1% peak campaign drop',
    barWidth: '86%',
    accent: '#d391bd',
    bgTint: 'rgba(255, 197, 236, 0.28)',
    side: 'left-top',
  },
  {
    id: 'roster',
    label: 'Represented Roster',
    target: 45,
    suffix: '+',
    decimals: 0,
    delta: 'Riders, UGC & models',
    barWidth: '90%',
    accent: '#35445f',
    bgTint: 'rgba(179, 190, 235, 0.28)',
    side: 'right-top',
  },
  {
    id: 'assets',
    label: 'Assets Delivered',
    target: 180,
    suffix: '+',
    decimals: 0,
    delta: '9:16 Reels & paid social',
    barWidth: '84%',
    accent: '#18181b',
    bgTint: 'rgba(221, 226, 255, 0.45)',
    side: 'left-bottom',
  },
  {
    id: 'roas',
    label: 'Tracked ROAS',
    target: 3.9,
    suffix: 'x',
    decimals: 1,
    delta: 'Equestrian Stockholm drop',
    barWidth: '88%',
    accent: '#d391bd',
    bgTint: 'rgba(255, 197, 236, 0.24)',
    side: 'right-bottom',
  },
];

export function PhoneFeedScreen({ stage }: { stage: FeedStage }) {
  const showSplash = stage === 'splash';
  const showSkeleton = stage === 'skeleton';
  const showBrand = stage === 'brand' || stage === 'metrics';

  return (
    <div
      className="relative w-full h-full overflow-hidden select-none flex flex-col rounded-[2.2rem]"
      style={{
        backgroundColor: showSplash ? '#f4b5d8' : '#ffffff',
        transition: 'background-color 0.4s ease',
      }}
    >
      {/* Subtle diagonal glass reflection across the real smartphone screen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-tr from-transparent via-white/10 to-white/25 opacity-60"
      />

      {/* iOS Top Status Bar + Dynamic Island with subtle camera lens ring */}
      <div
        className={`relative z-20 flex items-center justify-between px-4 pt-2.5 pb-1.5 text-[9px] font-semibold ${
          showSplash ? 'text-[#1c1318]' : 'text-[#111827]'
        }`}
      >
        <span>9:41</span>
        <div className="w-[48px] h-[14px] bg-black rounded-full mx-auto flex items-center justify-end pr-1.5 shadow-inner border border-white/10">
          <span className="w-[5px] h-[5px] rounded-full bg-[#1a2234] ring-1 ring-[#3b82f6]/40" />
        </div>
        <div className="flex items-center gap-1">
          <span>5G</span>
          <div className="flex items-end gap-[1px] h-[7px]">
            <span className="w-[1.5px] h-[3px] bg-current rounded-full" />
            <span className="w-[1.5px] h-[4.5px] bg-current rounded-full" />
            <span className="w-[1.5px] h-[6px] bg-current rounded-full" />
            <span className="w-[1.5px] h-[7px] bg-current rounded-full" />
          </div>
          <div className="w-[14px] h-[7.5px] border border-current rounded-[2px] p-[1px] flex items-center">
            <div className="w-full h-full bg-current rounded-[1px]" />
          </div>
        </div>
      </div>

      {/* Stage Screens */}
      <div className="relative flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          {showSplash && (
            <motion.div
              key="splash"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-[#f4b5d8] pb-24"
            >
              <div className="text-center leading-none">
                <div className="text-[26px] md:text-[31px] font-semibold tracking-[-0.04em] text-[#1a1318]">
                  sportin
                </div>
                <div className="mt-1 text-[7.5px] md:text-[8.5px] font-bold tracking-[0.38em] text-[#1a1318] uppercase pl-[0.38em]">
                  SWEDEN
                </div>
              </div>
            </motion.div>
          )}

          {showSkeleton && (
            <motion.div
              key="skeleton"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.32 }}
              className="absolute inset-0 bg-white px-3 pt-1 pb-3 flex flex-col justify-between"
            >
              <div>
                {/* IG Header Skeleton */}
                <div className="flex items-center justify-between py-1.5 border-b border-black/5">
                  <div className="h-3.5 w-20 rounded bg-zinc-200 animate-pulse" />
                  <div className="flex gap-1.5">
                    <div className="w-3.5 h-3.5 rounded-full bg-zinc-200 animate-pulse" />
                    <div className="w-3.5 h-3.5 rounded-full bg-zinc-200 animate-pulse" />
                  </div>
                </div>

                {/* Story Circles Skeleton */}
                <div className="flex items-center gap-2 py-2 border-b border-black/5 overflow-hidden">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="flex flex-col items-center gap-1 shrink-0">
                      <div className="w-8 h-8 rounded-full bg-zinc-200 animate-pulse" />
                      <div className="w-6 h-1.5 rounded bg-zinc-200 animate-pulse" />
                    </div>
                  ))}
                </div>

                {/* Post Author Grey Placeholders */}
                <div className="flex items-center gap-2 py-2">
                  <div className="w-6 h-6 rounded-full bg-zinc-200 animate-pulse shrink-0" />
                  <div className="flex-1 space-y-1">
                    <div className="h-2 w-24 rounded bg-zinc-200 animate-pulse" />
                    <div className="h-1.5 w-16 rounded bg-zinc-100 animate-pulse" />
                  </div>
                </div>

                {/* Post Media Grey Shimmer Block */}
                <div className="w-full aspect-[4/4.2] rounded-xl bg-zinc-200/90 animate-pulse" />

                {/* Action & Caption Placeholders */}
                <div className="mt-2 space-y-1.5">
                  <div className="flex gap-2">
                    <div className="w-3.5 h-3.5 rounded bg-zinc-200 animate-pulse" />
                    <div className="w-3.5 h-3.5 rounded bg-zinc-200 animate-pulse" />
                    <div className="w-3.5 h-3.5 rounded bg-zinc-200 animate-pulse" />
                  </div>
                  <div className="h-2 w-28 rounded bg-zinc-200 animate-pulse" />
                  <div className="h-1.5 w-36 rounded bg-zinc-100 animate-pulse" />
                </div>
              </div>

              <div className="flex items-center justify-around pt-1.5 border-t border-black/5">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="w-3.5 h-3.5 rounded bg-zinc-200 animate-pulse" />
                ))}
              </div>
            </motion.div>
          )}

          {showBrand && (
            <motion.div
              key="brand"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 bg-white flex flex-col justify-between"
            >
              <div>
                {/* Instagram Top Bar */}
                <div className="flex items-center justify-between px-3 py-1 border-b border-black/5">
                  <span className="text-[11px] font-bold tracking-tight text-black">
                    SportIN Feed
                  </span>
                  <div className="flex items-center gap-2 text-black">
                    <Heart className="w-3.5 h-3.5" />
                    <Send className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Partner Brand & Creator Stories Row */}
                <div className="flex items-center gap-2 px-3 py-1.5 border-b border-black/5 overflow-hidden">
                  {[
                    { name: 'ES', active: true },
                    { name: 'Ebba', active: true },
                    { name: 'Nellie', active: false },
                    { name: 'Uhip', active: false },
                  ].map((s) => (
                    <div key={s.name} className="flex flex-col items-center gap-0.5 shrink-0">
                      <div
                        className={`w-7 h-7 rounded-full p-[1.5px] ${
                          s.active
                            ? 'bg-gradient-to-tr from-[#f59e0b] via-[#ec4899] to-[#8b5cf6]'
                            : 'bg-zinc-200'
                        }`}
                      >
                        <div className="w-full h-full rounded-full bg-black text-white flex items-center justify-center text-[6.5px] font-bold">
                          {s.name}
                        </div>
                      </div>
                      <span className="text-[6.5px] text-zinc-600 truncate max-w-[30px]">
                        {s.name}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Active Partner Brand Post Header */}
                <div className="flex items-center justify-between px-3 py-1.5">
                  <div className="flex items-center gap-1.5">
                    <div className="w-5 h-5 rounded-full bg-[#18181b] text-white flex items-center justify-center text-[6px] font-serif font-bold">
                      ES
                    </div>
                    <div className="leading-tight">
                      <div className="flex items-center gap-1">
                        <span className="text-[8.5px] font-bold text-black">
                          equestrianstockholm
                        </span>
                        <span className="w-2.5 h-2.5 rounded-full bg-[#3897f0] text-white inline-flex items-center justify-center text-[5px]">
                          ✓
                        </span>
                      </div>
                      <div className="text-[6.5px] text-zinc-500">
                        Paid partnership · SportIN Sweden
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] text-zinc-400 font-bold">•••</span>
                </div>

                {/* Campaign Image Card */}
                <div className="relative mx-2.5 rounded-lg overflow-hidden aspect-[4/4.05] bg-zinc-100">
                  <img
                    src={MP_ASSETS.prodPhoto1}
                    alt="Equestrian Stockholm x SportIN Sweden collaboration"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-1.5 left-1.5 right-1.5 bg-black/75 backdrop-blur-sm text-white rounded-md px-2 py-1 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[7px] font-medium">
                      <ShoppingBag className="w-2.5 h-2.5 text-[#ffc5ec]" />
                      <span>Nordic Drop · Skåne Roster</span>
                    </div>
                    <span className="text-[6.5px] font-bold text-[#ffc5ec]">
                      6.1% ER
                    </span>
                  </div>
                </div>

                {/* Likes & Caption */}
                <div className="px-3 pt-1.5">
                  <div className="flex items-center justify-between text-black">
                    <div className="flex items-center gap-2">
                      <motion.div
                        initial={{ scale: 0.7 }}
                        animate={{ scale: [1, 1.28, 1] }}
                        transition={{ duration: 0.5, delay: 0.15 }}
                      >
                        <Heart className="w-3.5 h-3.5 fill-[#ff2e63] text-[#ff2e63]" />
                      </motion.div>
                      <MessageCircle className="w-3.5 h-3.5" />
                      <Send className="w-3.5 h-3.5" />
                    </div>
                    <Bookmark className="w-3.5 h-3.5" />
                  </div>
                  <div className="mt-1 text-[8px] font-bold text-black">
                    420K+ organic views
                  </div>
                  <div className="text-[7px] text-zinc-700 leading-snug line-clamp-2">
                    <span className="font-semibold text-black">equestrianstockholm</span>{' '}
                    Autumn drop with @ebbanilsson & @sofijaarvidsson via @sportinsweden.se
                  </div>
                </div>
              </div>

              {/* Instagram Bottom Nav */}
              <div className="flex items-center justify-around py-1.5 border-t border-black/5 text-black">
                <Home className="w-3.5 h-3.5 fill-current" />
                <Search className="w-3.5 h-3.5 text-zinc-500" />
                <PlusSquare className="w-3.5 h-3.5 text-zinc-500" />
                <User className="w-3.5 h-3.5 text-zinc-500" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function GlassMetricCard({
  metric,
  stage,
  idx,
}: {
  metric: (typeof FEED_METRICS)[number];
  stage: FeedStage;
  idx: number;
}) {
  const isVisible = stage !== 'splash';
  const isLoading = stage === 'skeleton' || stage === 'brand';
  const isReady = stage === 'metrics';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={
        isVisible
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 20, scale: 0.95 }
      }
      transition={{
        duration: 0.52,
        delay: idx * 0.09,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`pointer-events-auto relative rounded-2xl backdrop-blur-2xl bg-white/58 border border-white/85 shadow-[0_18px_46px_rgba(31,38,75,0.10),inset_0_1px_1px_rgba(255,255,255,0.95)] p-4 md:p-5 ${
        isReady ? 'glass-card-sheen' : ''
      }`}
    >
      {/* Subtle inner frosted highlight rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/75 via-white/10 to-[#ffc5ec]/20 opacity-80"
      />

      <div className="relative z-10">
        {/* Card Header: Label + Icon */}
        <div className="flex items-center justify-between gap-2 mb-2.5 min-h-[28px]">
          {isLoading ? (
            <div className="glass-shimmer-bar h-3.5 w-28 rounded-md" />
          ) : (
            <motion.span
              initial={{ opacity: 0, filter: 'blur(8px)', y: 4 }}
              animate={
                isReady
                  ? { opacity: 1, filter: 'blur(0px)', y: 0 }
                  : { opacity: 0, filter: 'blur(8px)', y: 4 }
              }
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-[11px] font-semibold uppercase tracking-wider text-[#35445f]"
            >
              {metric.label}
            </motion.span>
          )}
          <span
            className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-white/70 shadow-sm backdrop-blur-md shrink-0"
            style={{ backgroundColor: metric.bgTint }}
          >
            <TrendingUp className="w-3.5 h-3.5 text-black" />
          </span>
        </div>

        {/* Primary KPI Readout with Glassified Loading -> Blur-to-Crisp Unblur */}
        <div className="min-h-[36px] flex items-center">
          {isLoading ? (
            <div className="glass-shimmer-bar h-8 w-36 rounded-lg" />
          ) : (
            <motion.div
              initial={{ opacity: 0, filter: 'blur(12px)', scale: 0.96 }}
              animate={
                isReady
                  ? { opacity: 1, filter: 'blur(0px)', scale: 1 }
                  : { opacity: 0, filter: 'blur(12px)', scale: 0.96 }
              }
              transition={{ duration: 0.6, delay: 0.08 + idx * 0.09, ease: [0.16, 1, 0.3, 1] }}
              className="text-2xl md:text-[2rem] font-semibold tracking-tight text-black leading-none"
            >
              <CountUpValue
                target={metric.target}
                active={isReady}
                prefix={metric.prefix ?? ''}
                decimals={metric.decimals}
                suffix={metric.suffix ?? ''}
              />
            </motion.div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="mt-3 h-1.5 w-full rounded-full bg-white/65 border border-white/70 overflow-hidden backdrop-blur-sm">
          {isLoading ? (
            <div className="glass-shimmer-bar h-full w-2/3 rounded-full" />
          ) : (
            <motion.div
              initial={{ width: '0%' }}
              animate={isReady ? { width: metric.barWidth } : { width: '0%' }}
              transition={{ duration: 0.95, delay: 0.18 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full"
              style={{ backgroundColor: metric.accent }}
            />
          )}
        </div>

        {/* Delta Subtitle */}
        <div className="mt-2.5 min-h-[16px] flex items-center">
          {isLoading ? (
            <div className="glass-shimmer-bar h-2.5 w-24 rounded-md opacity-85" />
          ) : (
            <motion.div
              initial={{ opacity: 0, filter: 'blur(6px)', y: 3 }}
              animate={
                isReady
                  ? { opacity: 1, filter: 'blur(0px)', y: 0 }
                  : { opacity: 0, filter: 'blur(6px)', y: 3 }
              }
              transition={{ duration: 0.5, delay: 0.16 + idx * 0.09, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs text-[#3f4654] font-medium"
            >
              {metric.delta}
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function FeedMetricsOverlay({ stage }: { stage: FeedStage }) {
  const { t } = useLanguage();
  const translated = FEED_METRICS.map((m, i) => ({
    ...m,
    label: t.feed.cardLabels[i] ?? m.label,
    delta: t.feed.cardDeltas[i] ?? m.delta,
  }));

  return (
    <div className="relative z-10 w-full max-w-[1160px] mx-auto px-4 pointer-events-none">
      {/* Subtle ambient glow behind the central phone so frosted-glass blur pops cleanly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 top-2 bottom-0 -z-10 flex items-center justify-between opacity-75"
      >
        <div className="w-[38%] h-72 rounded-full bg-gradient-to-tr from-[#ffc5ec]/35 via-[#dde2ff]/40 to-transparent blur-3xl" />
        <div className="w-[38%] h-72 rounded-full bg-gradient-to-tl from-[#b3beeb]/35 via-[#ffc5ec]/30 to-transparent blur-3xl" />
      </div>

      {/* Desktop: 2 cards on Left + 2 cards on Right of central phone; Mobile: neat 2x2 grid */}
      <div className="grid grid-cols-2 lg:grid-cols-12 gap-3 md:gap-5 items-center mt-4 lg:mt-10">
        {/* Left Column Cards (Desktop col-span-4) */}
        <div className="col-span-2 lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3 md:gap-6">
          {[translated[0], translated[2]].map((metric, idx) => (
            <GlassMetricCard key={metric.id} metric={metric} stage={stage} idx={idx} />
          ))}
        </div>

        {/* Center Spacer Column for the Hand-Held Phone */}
        <div className="hidden lg:block lg:col-span-4 min-h-[360px]" />

        {/* Right Column Cards (Desktop col-span-4) */}
        <div className="col-span-2 lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3 md:gap-6">
          {[translated[1], translated[3]].map((metric, idx) => (
            <GlassMetricCard key={metric.id} metric={metric} stage={stage} idx={idx + 2} />
          ))}
        </div>
      </div>
    </div>
  );
}
