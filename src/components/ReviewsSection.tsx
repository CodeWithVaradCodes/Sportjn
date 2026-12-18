import { useState } from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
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

export function ReviewsSection() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<'all' | 'brands' | 'creators'>('all');

  const items =
    filter === 'all'
      ? VERIFIED_REVIEWS
      : VERIFIED_REVIEWS.filter((r) => r.category === filter);

  return (
    <section
      id="client-reviews"
      aria-label="Partner and Creator Reviews"
      className="relative bg-[#f6f8ff] py-16 md:py-24 px-[5%]"
    >
      <div className="w-layout-blockcontainer container-large w-container">
        {/* Header + Filter Controls */}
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
                  onClick={() => setFilter(tab.id)}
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

        {/* 3-Column Responsive Review Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {items.map((review, idx) => (
            <motion.article
              key={review.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="flex flex-col justify-between rounded-[1.5rem] bg-white border border-black/8 p-6 md:p-7 shadow-[0_12px_36px_rgba(28,36,52,0.05)] hover:shadow-[0_18px_46px_rgba(28,36,52,0.09)] transition-shadow"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1 text-[#d391bd]" aria-label={`${review.rating} out of 5 stars`}>
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star key={s} className="w-3.5 h-3.5 fill-current" />
                    ))}
                    <span className="ml-1.5 text-xs font-semibold text-[#1c1c1c] tabular-nums">
                      {review.rating}
                    </span>
                  </div>
                  <Quote className="w-5 h-5 text-[#35445f]/25 shrink-0" aria-hidden="true" />
                </div>

                <p className="text-sm md:text-[15px] text-[#2b303a] leading-relaxed">
                  “{review.quote}”
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-black/8 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#1c1c1c] truncate">
                    {review.author}
                  </div>
                  <div className="text-xs text-[#64748b] truncate">
                    {review.organization} · {review.role}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-base font-bold text-[#35445f] tabular-nums leading-tight">
                    {review.metricValue}
                  </div>
                  <div className="text-[11px] text-[#64748b]">{review.metricLabel}</div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
