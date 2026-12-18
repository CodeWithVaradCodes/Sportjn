import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Pause, Play, Quote, Star } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface ReviewItem {
  id: string;
  category: 'brands' | 'creators';
  quote: string;
  author: string;
  role: string;
  organization: string;
  metricValue: string;
  metricLabel: string;
  rating: string;
}

const VERIFIED_REVIEWS: ReviewItem[] = [
  {
    id: 'eq-stockholm',
    category: 'brands',
    quote:
      'Working with SportIN Sweden gave us the exact balance of genuine equestrian credibility and commercial precision required for a seasonal drop. Our autumn launch hit record save rates across Sweden and Denmark.',
    author: 'Nordic Marketing Team',
    role: 'Brand Partnerships',
    organization: 'Equestrian Stockholm',
    metricValue: '3.9x',
    metricLabel: 'Tracked ROAS · 6.1% ER',
    rating: '5.0',
  },
  {
    id: 'herbox-review',
    category: 'brands',
    quote:
      'SportIN bridged active equestrian culture with our wider sport and wellness positioning. Their riders woven into daily training routines created trust and search lift traditional paid banners could never buy.',
    author: 'Growth & Brand Team',
    role: 'Campaign Lead',
    organization: 'Herbox',
    metricValue: '610K',
    metricLabel: 'Cumulative reach · +48% search lift',
    rating: '5.0',
  },
  {
    id: 'hansbo-uhip',
    category: 'brands',
    quote:
      'Having models who actually ride and handle horses makes every shoot calm and effortless. Garments move naturally in real Nordic autumn rain, and all 24 ad-ready UGC cuts arrived on day 12.',
    author: 'Production & Growth Lead',
    role: 'E-commerce & Creative',
    organization: 'Hansbo Sport & Uhip',
    metricValue: '-34%',
    metricLabel: 'Lower Meta CPA · 24 assets',
    rating: '5.0',
  },
  {
    id: 'ebba-creator',
    category: 'creators',
    quote:
      'Before SportIN Sweden I handled brand DMs in between early mornings at the stable and show weekends. Sofia negotiated proper licensing fees, protected my exclusivity, and doubled my recurring partnerships.',
    author: 'Ebba Nilsson',
    role: 'Show Jumper · 64.2K',
    organization: '@ebbanilsson',
    metricValue: '5.4%',
    metricLabel: 'Avg ER · Equestrian Stockholm drops',
    rating: '5.0',
  },
  {
    id: 'nellie-creator',
    category: 'creators',
    quote:
      'Having an agency run by an active rider changes everything. Briefs never clash with major competition schedules, and every campaign feels 100% authentic to my horse welfare standards and community.',
    author: 'Nellie Berntsson',
    role: 'Jumping & Wellness · 118.5K',
    organization: '@nellieberntsson',
    metricValue: '+65%',
    metricLabel: 'Year-1 contract growth',
    rating: '5.0',
  },
  {
    id: 'sofija-creator',
    category: 'creators',
    quote:
      'From structuring 6-month ambassador agreements with Uhip and Hansbo Sport to clear ICC ad compliance, SportIN gives dressage riders business protection without losing our genuine voice.',
    author: 'Sofija Arvidsson',
    role: 'Dressage Athlete · 41.8K',
    organization: '@sofijaarvidsson',
    metricValue: '5.8%',
    metricLabel: 'Avg Engagement · Gear Series',
    rating: '5.0',
  },
];

function VerticalReviewTrack({
  items,
  direction,
  speedPxPerSec,
  paused,
  selectedId,
  onSelect,
}: {
  items: ReviewItem[];
  direction: 'up' | 'down';
  speedPxPerSec: number;
  paused: boolean;
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef<number>(0);
  const localHoverRef = useRef(false);

  // Reset scroll offset whenever filtered list changes
  useEffect(() => {
    posRef.current = 0;
  }, [items]);

  // Smooth GPU requestAnimationFrame vertical scrolling loop (pauses cleanly on hover or toggle)
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      const el = trackRef.current;
      if (el && !paused && !localHoverRef.current && items.length > 0) {
        const halfHeight = el.scrollHeight / 2;
        if (halfHeight > 0) {
          if (direction === 'up') {
            posRef.current -= speedPxPerSec * dt;
            if (posRef.current <= -halfHeight) posRef.current += halfHeight;
          } else {
            if (posRef.current === 0) posRef.current = -halfHeight;
            posRef.current += speedPxPerSec * dt;
            if (posRef.current >= 0) posRef.current -= halfHeight;
          }
          el.style.transform = `translate3d(0, ${posRef.current.toFixed(2)}px, 0)`;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [direction, speedPxPerSec, paused, items]);

  const doubled = useMemo(() => [...items, ...items], [items]);

  return (
    <div
      onMouseEnter={() => {
        localHoverRef.current = true;
      }}
      onMouseLeave={() => {
        localHoverRef.current = false;
      }}
      className="relative h-[460px] md:h-[520px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
    >
      <div ref={trackRef} className="flex flex-col gap-4 will-change-transform py-2">
        {doubled.map((review, i) => {
          const isSelected = review.id === selectedId;
          return (
            <button
              key={`${review.id}-${i}`}
              type="button"
              onClick={() => onSelect(review.id)}
              className={`w-full text-left rounded-[1.35rem] p-5 border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#1c1c1c] text-white border-[#1c1c1c] shadow-[0_18px_40px_rgba(28,36,52,0.18)]'
                  : 'bg-white text-[#1c1c1c] border-black/8 shadow-[0_8px_24px_rgba(28,36,52,0.06)] hover:border-[#d391bd]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-1 text-[#d391bd]">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="w-3 h-3 fill-current" />
                  ))}
                  <span
                    className={`ml-1 text-[11px] font-semibold tabular-nums ${
                      isSelected ? 'text-white/90' : 'text-[#1c1c1c]'
                    }`}
                  >
                    {review.rating}
                  </span>
                </div>
                <span
                  className={`text-xs font-bold tabular-nums ${
                    isSelected ? 'text-[#ffc5ec]' : 'text-[#35445f]'
                  }`}
                >
                  {review.metricValue}
                </span>
              </div>

              <p
                className={`text-xs sm:text-[13px] leading-relaxed line-clamp-3 ${
                  isSelected ? 'text-white/85' : 'text-[#444b5a]'
                }`}
              >
                “{review.quote}”
              </p>

              <div
                className={`mt-3 pt-3 border-t flex items-center justify-between gap-2 ${
                  isSelected ? 'border-white/15' : 'border-black/10'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold truncate">{review.author}</div>
                  <div
                    className={`text-[11px] truncate ${
                      isSelected ? 'text-white/65' : 'text-[#64748b]'
                    }`}
                  >
                    {review.organization}
                  </div>
                </div>
                <span
                  className={`text-[10px] font-medium shrink-0 ${
                    isSelected ? 'text-[#ffc5ec]' : 'text-[#35445f]'
                  }`}
                >
                  {review.metricLabel.split('·')[0].trim()}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ReviewsSection() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<'all' | 'brands' | 'creators'>('all');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [streamPaused, setStreamPaused] = useState(false);

  const items = useMemo(
    () =>
      filter === 'all'
        ? VERIFIED_REVIEWS
        : VERIFIED_REVIEWS.filter((r) => r.category === filter),
    [filter]
  );

  const activeReview = items[selectedIdx % items.length] ?? VERIFIED_REVIEWS[0];

  // Auto-cycle active spotlight smoothly when user isn't interacting
  useEffect(() => {
    if (streamPaused) return;
    const id = window.setInterval(() => {
      setSelectedIdx((i) => (i + 1) % items.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [items.length, streamPaused]);

  const leftCol = useMemo(() => {
    const even = items.filter((_, i) => i % 2 === 0);
    return even.length > 0 ? even : items;
  }, [items]);

  const rightCol = useMemo(() => {
    const odd = items.filter((_, i) => i % 2 === 1);
    return odd.length > 0 ? odd : [...items].reverse();
  }, [items]);

  return (
    <section
      id="client-reviews"
      aria-label="Partner and Creator Reviews"
      className="relative bg-[#f6f8ff] py-16 md:py-24 px-[5%] overflow-hidden"
    >
      <div className="w-layout-blockcontainer container-large w-container">
        {/* Header + Interactive Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-[38rem]">
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#35445f] mb-2">
              {t.reviews.kicker}
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55 }}
              className="section-title-48 text-[#1c1c1c]"
            >
              {t.reviews.heading}
            </motion.h2>
            <p className="p3-16-regular text-left text-[#4d4d4d] mt-3">
              {t.reviews.subtitle}
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-white border border-black/10 self-start lg:self-auto shrink-0 shadow-xs">
            {(
              [
                { id: 'all', label: t.reviews.tabAll },
                { id: 'brands', label: t.reviews.tabBrands },
                { id: 'creators', label: t.reviews.tabCreators },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setFilter(tab.id);
                    setSelectedIdx(0);
                  }}
                  className={`px-4 py-2 rounded-full text-xs md:text-sm font-semibold whitespace-nowrap cursor-pointer border-0 transition-all ${
                    active
                      ? 'bg-[#35445f] text-white shadow-sm'
                      : 'bg-transparent text-[#4d4d4d] hover:text-black'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split: Spotlight Story Reader (Left) + Dual Vertical Animated Marquee Streams (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Featured Vertical Deck Reader */}
          <div className="lg:col-span-5">
            <div className="relative rounded-[1.75rem] bg-white border border-black/10 p-7 md:p-9 shadow-[0_24px_60px_rgba(28,36,52,0.08)] min-h-[360px] flex flex-col justify-between overflow-hidden">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-1 text-[#d391bd]">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-current" />
                  ))}
                  <span className="ml-2 text-xs font-semibold text-[#1c1c1c] tabular-nums">
                    {activeReview.rating} / 5.0
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label={streamPaused ? 'Resume vertical review stream' : 'Pause vertical review stream'}
                    onClick={() => setStreamPaused((p) => !p)}
                    className="w-8 h-8 rounded-full border border-black/10 bg-[#f6f8ff] hover:bg-[#ebeeff] flex items-center justify-center text-[#35445f] cursor-pointer transition-colors"
                  >
                    {streamPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    aria-label="Previous review"
                    onClick={() => setSelectedIdx((i) => (i - 1 + items.length) % items.length)}
                    className="w-8 h-8 rounded-full border border-black/10 bg-white hover:bg-[#f6f8ff] flex items-center justify-center text-[#1c1c1c] cursor-pointer transition-colors"
                  >
                    <ChevronUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next review"
                    onClick={() => setSelectedIdx((i) => (i + 1) % items.length)}
                    className="w-8 h-8 rounded-full border border-black/10 bg-white hover:bg-[#f6f8ff] flex items-center justify-center text-[#1c1c1c] cursor-pointer transition-colors"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeReview.id}
                  initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -24, filter: 'blur(4px)' }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="my-6"
                >
                  <Quote className="w-7 h-7 text-[#ffc5ec] mb-3" aria-hidden="true" />
                  <p className="text-lg md:text-xl font-medium text-[#1c1c1c] leading-relaxed">
                    “{activeReview.quote}”
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="pt-5 border-t border-black/8 flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-base font-semibold text-[#1c1c1c] truncate">
                    {activeReview.author}
                  </div>
                  <div className="text-xs text-[#64748b] mt-0.5 truncate">
                    {activeReview.organization} · {activeReview.role}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-2xl font-bold text-[#35445f] tabular-nums leading-none">
                    {activeReview.metricValue}
                  </div>
                  <div className="text-[11px] text-[#64748b] mt-1">{activeReview.metricLabel}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Dual Counter-Flowing Vertical Animated Review Columns (all items on mobile, dual columns on md+) */}
          <div className="lg:col-span-7">
            <div className="md:hidden">
              <VerticalReviewTrack
                items={items}
                direction="up"
                speedPxPerSec={26}
                paused={streamPaused}
                selectedId={activeReview.id}
                onSelect={(id) => {
                  const found = items.findIndex((r) => r.id === id);
                  if (found >= 0) setSelectedIdx(found);
                }}
              />
            </div>
            <div className="hidden md:grid md:grid-cols-2 gap-4">
              <VerticalReviewTrack
                items={leftCol}
                direction="up"
                speedPxPerSec={26}
                paused={streamPaused}
                selectedId={activeReview.id}
                onSelect={(id) => {
                  const found = items.findIndex((r) => r.id === id);
                  if (found >= 0) setSelectedIdx(found);
                }}
              />
              <VerticalReviewTrack
                items={rightCol}
                direction="down"
                speedPxPerSec={22}
                paused={streamPaused}
                selectedId={activeReview.id}
                onSelect={(id) => {
                  const found = items.findIndex((r) => r.id === id);
                  if (found >= 0) setSelectedIdx(found);
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
