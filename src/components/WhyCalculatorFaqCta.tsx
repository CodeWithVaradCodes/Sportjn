import { useEffect, useMemo, useRef, useState } from 'react';
import lottie from 'lottie-web';
import { motion } from 'framer-motion';
import {
  CURRENCY_CONFIG,
  CurrencyCode,
  FAQ_DATA,
  FaqCategory,
  ModalFlowType,
  MP_ASSETS,
  WHY_CREATORS_TABS,
} from '../data/metapicExactData';
import { MetapicLogo } from './MetapicLogo';
import { ReviewsSection } from './ReviewsSection';
import { useLanguage } from '../i18n/LanguageContext';

interface WhyCalculatorFaqCtaProps {
  onOpenModal: (flow: ModalFlowType) => void;
}

const CURRENCIES: CurrencyCode[] = ['EUR', 'GBP', 'USD', 'SEK', 'PLN'];

function WhyTabIcon({ idx }: { idx: number }) {
  if (idx === 0) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 12 12" fill="none">
        <path d="M5.5 2H3.5C2.67157 2 2 2.67157 2 3.5V8.5C2 9.32843 2.67157 10 3.5 10H8.5C9.32843 10 10 9.32843 10 8.5V6.5" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
        <path d="M7.5 4.5L10 2M10 2H8M10 2V4" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (idx === 1) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 14 14" fill="none">
        <path d="M4.06641 9.93293V8.33293M6.73307 9.93293V5.13293M9.39974 9.93293V7.7996" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
        <circle cx="10.4672" cy="3.53286" r="1.6" stroke="currentColor" strokeWidth="0.8" />
        <path d="M12.0669 6.99967C12.0669 10.5823 10.5829 12.0663 7.00026 12.0663C3.41759 12.0663 1.93359 10.5823 1.93359 6.99967C1.93359 3.41699 3.41759 1.933 7.00026 1.933" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (idx === 2) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 12 12" fill="none">
        <path d="M10.387 9C10.7617 9 11.0597 8.76423 11.3272 8.43457C11.875 7.75972 10.9757 7.22042 10.6327 6.9563C10.284 6.68781 9.89471 6.53571 9.5 6.5M9 5.5C9.69036 5.5 10.25 4.94036 10.25 4.25C10.25 3.55964 9.69036 3 9 3" stroke="currentColor" strokeWidth="0.75" strokeLinecap="round" />
        <path d="M1.61298 9C1.23833 9 0.940334 8.76423 0.672773 8.43457C0.125044 7.75972 1.02434 7.22042 1.36732 6.9563C1.71599 6.68781 2.10529 6.53571 2.5 6.5M2.75 5.5C2.05964 5.5 1.5 4.94036 1.5 4.25C1.5 3.55964 2.05964 3 2.75 3" stroke="currentColor" strokeWidth="0.75" strokeLinecap="round" />
        <path d="M4.0419 7.55559C3.53101 7.8715 2.19149 8.51654 3.00735 9.32371C3.40589 9.71801 3.84976 10 4.40781 10H7.59219C8.15024 10 8.59411 9.71801 8.99265 9.32371C9.80851 8.51654 8.46899 7.8715 7.9581 7.55559C6.76007 6.8148 5.23993 6.8148 4.0419 7.55559Z" stroke="currentColor" strokeWidth="0.75" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7.75 3.75C7.75 4.7165 6.9665 5.5 6 5.5C5.0335 5.5 4.25 4.7165 4.25 3.75C4.25 2.7835 5.0335 2 6 2C6.9665 2 7.75 2.7835 7.75 3.75Z" stroke="currentColor" strokeWidth="0.75" />
      </svg>
    );
  }
  if (idx === 3) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 12 12" fill="none">
        <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="0.75" />
        <ellipse cx="6" cy="6" rx="2" ry="5" stroke="currentColor" strokeWidth="0.75" />
        <path d="M1 6H11" stroke="currentColor" strokeWidth="0.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 14 14" fill="none">
      <circle cx="9.934" cy="8.066" r="0.8" stroke="currentColor" strokeWidth="0.8" />
      <path d="M10.681 4.86638C10.716 4.69406 10.7344 4.5157 10.7344 4.33305C10.7344 2.86029 9.54047 1.66638 8.06771 1.66638C6.59495 1.66638 5.40104 2.86029 5.40104 4.33305" stroke="currentColor" strokeWidth="0.8" />
      <path d="M4.33464 4.86276H9.13464C10.6431 4.86276 11.3974 4.86276 11.866 5.33161C12.3346 5.80047 12.3346 6.55508 12.3346 8.0643V9.13149C12.3346 10.6407 12.3346 11.3953 11.866 11.8642C11.3974 12.333 10.6431 12.333 9.13464 12.333H5.93464C3.92331 12.333 2.91765 12.333 2.29281 11.7079C1.66797 11.0828 1.66797 10.0766 1.66797 8.0643V6.99712C1.66797 4.98483 1.66797 3.97868 2.29281 3.35354C2.79579 2.85031 3.54553 2.75217 4.86797 2.73303H5.93464" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
    </svg>
  );
}

export function WhyCalculatorFaqCta({ onOpenModal }: WhyCalculatorFaqCtaProps) {
  const { t } = useLanguage();
  const [activeWhyIdx, setActiveWhyIdx] = useState(0);
  const [calcMode, setCalcMode] = useState<'creators' | 'brands'>('creators');
  const [currency, setCurrency] = useState<CurrencyCode>('SEK');
  const [followers, setFollowers] = useState<number>(CURRENCY_CONFIG.SEK.defaultClicks);
  const [engagementRate, setEngagementRate] = useState<number>(CURRENCY_CONFIG.SEK.defaultPrice);
  const [campaignsPerMonth, setCampaignsPerMonth] = useState<number>(CURRENCY_CONFIG.SEK.defaultPosts);
  // For Brands mode (based on sportin-sweden.ai.studio Samarbetskalkylator)
  const [brandCreatorsCount, setBrandCreatorsCount] = useState<number>(8);
  const [publishRatePct, setPublishRatePct] = useState<number>(92);
  const [costPerCreatorSek, setCostPerCreatorSek] = useState<number>(4500);
  const [faqTab, setFaqTab] = useState<FaqCategory>('general');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const lottieContainerRef = useRef<HTMLDivElement | null>(null);

  // Exact Metapic Lottie SVG animation in .cta__bg (footer.json)
  useEffect(() => {
    const container = lottieContainerRef.current;
    if (!container) return;
    const anim = lottie.loadAnimation({
      container,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: MP_ASSETS.ctaLottieJson,
    });
    return () => anim.destroy();
  }, []);

  const currCfg = CURRENCY_CONFIG[currency];

  const handleCurrencyChange = (next: CurrencyCode) => {
    setCurrency(next);
  };

  // Creators: SportIN representation monthly partnership potential (SEK base converted smoothly)
  const formattedCreatorMonthly = useMemo(() => {
    const baseSekPerCampaign = 2400 + (followers / 1000) * 145 * (engagementRate / 4.8);
    const totalSek = baseSekPerCampaign * campaignsPerMonth;
    const converted = Math.round(totalSek * currCfg.rateFromSek);
    return converted.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
  }, [followers, engagementRate, campaignsPerMonth, currCfg.rateFromSek]);

  // Brands: Total Investment + Expected Published Assets + Cost Per Published Video
  const brandStats = useMemo(() => {
    const totalSek = brandCreatorsCount * costPerCreatorSek;
    const expectedPosts = Math.max(1, Math.round((brandCreatorsCount * publishRatePct) / 100));
    const costPerVideoSek = totalSek / expectedPosts;
    const fmt = (sekVal: number) =>
      Math.round(sekVal * currCfg.rateFromSek)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
    return {
      totalFormatted: fmt(totalSek),
      expectedPosts,
      costPerVideoFormatted: fmt(costPerVideoSek),
      estimatedReachK: Math.round(brandCreatorsCount * 28.5),
    };
  }, [brandCreatorsCount, publishRatePct, costPerCreatorSek, currCfg.rateFromSek]);

  const pct = (val: number, min: number, max: number) =>
    Math.max(0, Math.min(100, ((val - min) / Math.max(0.0001, max - min)) * 100));

  const followersPct = pct(followers, currCfg.minClicks, currCfg.maxClicks);
  const erPct = pct(engagementRate, currCfg.minPrice, currCfg.maxPrice);
  const postsPct = pct(campaignsPerMonth, currCfg.minPosts, currCfg.maxPosts);

  const brandCreatorsPct = pct(brandCreatorsCount, 2, 45);
  const brandRatePct = pct(publishRatePct, 60, 100);
  const brandCostPct = pct(costPerCreatorSek, 1500, 15000);

  const faqItems = FAQ_DATA[faqTab];

  return (
    <>
      {/* SECTION 9: WHY RIDERS & BRANDS CHOOSE SPORTIN SWEDEN (#why) */}
      <section id="why" className="why">
        <div className="padding-global">
          <div className="w-layout-blockcontainer container-large w-container">
            <div className="padding-section-100">
              <div className="why__wr">
                <motion.h2
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6 }}
                  className="section-title-48"
                >
                  {t.why.heading}
                </motion.h2>

                <div className="why__tabs">
                  <div className="_w-tabs is-why w-tabs">
                    <div className="_w-tabs__menu is-why w-tab-menu">
                      {WHY_CREATORS_TABS.map((tab, idx) => {
                        const isCurrent = activeWhyIdx === idx;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveWhyIdx(idx)}
                            className={`_w-tabs__link ${tab.indexClass} w-inline-block w-tab-link text-left bg-transparent border-0 cursor-pointer ${
                              isCurrent ? 'w--current' : ''
                            }`}
                          >
                            <div className={`_w-tabs__link-icon ${tab.indexClass}`}>
                              <WhyTabIcon idx={idx} />
                            </div>
                            <div className="_w-tabs__link-info">
                              <div className="_w-tabs__link-title">{tab.title}</div>
                              <div
                                className="_w-tabs__link-more"
                                style={{
                                  display: 'block',
                                  maxHeight: isCurrent ? '120px' : '0px',
                                  opacity: isCurrent ? 1 : 0,
                                  overflow: 'hidden',
                                  transition: 'max-height 0.35s ease, opacity 0.3s ease',
                                }}
                              >
                                <div className="text-block">{tab.subtitle}</div>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="_w-tabs__content is-why w-tab-content">
                      {WHY_CREATORS_TABS.map((tab, idx) => {
                        const active = activeWhyIdx === idx;
                        return (
                          <div
                            key={tab.id}
                            className={`_w-tabs__pane w-tab-pane ${active ? 'w--tab-active' : ''}`}
                            style={{ display: active ? 'block' : 'none' }}
                          >
                            <div className="_w-tabs__pane-img">
                              <img src={tab.paneImg} alt={tab.paneAlt} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: DUAL EARNINGS & CAMPAIGN CALCULATOR (#calculator) */}
      <section id="calculator" className="calculator">
        <div className="padding-global">
          <div className="w-layout-blockcontainer container-large w-container">
            <div className="padding-section-100 is-calc">
              <div className="calculator__wr">
                <div className="section-b-title is-calculation">
                  <motion.h2
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6 }}
                    className="section-title-48"
                  >
                    {t.calculator.title}
                  </motion.h2>
                  <div className="p3-16-regular text-color-subtitle_whitebg split-3">
                    {t.calculator.subtitle}
                  </div>
                </div>

                <div className="calculator__baner">
                  <div className="w-layout-grid calculator__grid">
                    {/* Left Visual Card */}
                    <div className="calculator__left">
                      <div className="calculator__left-info">
                        <h3 className="calculator__left-title">
                          {calcMode === 'creators'
                            ? t.calculator.creatorHeading
                            : t.calculator.brandHeading}
                        </h3>
                      </div>
                      <div className="calculation__logo flex items-center">
                        <MetapicLogo variant="dark" className="h-[26px] w-auto object-contain" />
                      </div>
                      <div className="calculation__b _2">
                        <img
                          src={MP_ASSETS.calcFloat2}
                          alt="SportIN Sweden equestrian roster"
                        />
                      </div>
                      <div className="calculation__b _1">
                        <img
                          src={MP_ASSETS.calcFloat1}
                          alt="SportIN Sweden content creator"
                        />
                      </div>
                    </div>

                    {/* Right Interactive Controls with For Creators / For Brands Mode Switch */}
                    <div className="calculator__right">
                      <div className="tabs-7 w-tabs">
                        {/* Mode Switcher: For Creators vs For Brands */}
                        <div className="flex items-center justify-center mb-4">
                          <div className="inline-flex items-center p-1 rounded-full bg-[#e9ecf8] border border-[#d6dcf0]">
                            <button
                              type="button"
                              onClick={() => setCalcMode('creators')}
                              className={`px-5 py-2 rounded-full text-xs md:text-sm font-semibold border-0 cursor-pointer transition-all whitespace-nowrap ${
                                calcMode === 'creators'
                                  ? 'bg-[#1c1c1c] text-white shadow-sm'
                                  : 'bg-transparent text-[#35445f] hover:text-black'
                              }`}
                            >
                              {t.calculator.forCreatorsBtn}
                            </button>
                            <button
                              type="button"
                              onClick={() => setCalcMode('brands')}
                              className={`px-5 py-2 rounded-full text-xs md:text-sm font-semibold border-0 cursor-pointer transition-all whitespace-nowrap ${
                                calcMode === 'brands'
                                  ? 'bg-[#35445f] text-white shadow-sm'
                                  : 'bg-transparent text-[#35445f] hover:text-black'
                              }`}
                            >
                              {t.calculator.forBrandsBtn}
                            </button>
                          </div>
                        </div>

                        {/* 5 Flag Currency Tabs */}
                        <div className="currency w-tab-menu">
                          {CURRENCIES.map((code) => {
                            const cfg = CURRENCY_CONFIG[code];
                            const active = code === currency;
                            return (
                              <button
                                key={code}
                                type="button"
                                onClick={() => handleCurrencyChange(code)}
                                className={`tab-currency w-inline-block w-tab-link border-0 cursor-pointer ${
                                  active ? 'w--current' : ''
                                }`}
                              >
                                <img
                                  src={cfg.flagImg}
                                  alt={cfg.flagAlt}
                                  className="currency-img"
                                />
                                <div>{code}</div>
                              </button>
                            );
                          })}
                        </div>

                        {calcMode === 'creators' ? (
                          /* CREATORS CALCULATOR */
                          <div className="w-tab-content">
                            <div className="c-form__wr w-tab-pane w--tab-active" style={{ display: 'block' }}>
                              <div className="c-form__currency">
                                <div className="c-form__b-title">
                                  <h3 className="c-form__title">
                                    {t.calculator.creatorHeading}
                                  </h3>
                                  <div className="w-layout-hflex flex-center tabular-nums">
                                    {currCfg.symbolPosition === 'prefix' && (
                                      <div className="c-form__value">{currCfg.symbol}</div>
                                    )}
                                    <div className="c-form__value">{formattedCreatorMonthly}</div>
                                    {currCfg.symbolPosition === 'suffix' && (
                                      <div className="c-form__value">{currCfg.symbol}</div>
                                    )}
                                  </div>
                                </div>
                              </div>

                              <div className="c-form__ranges">
                                {/* Slider 1: Followers */}
                                <div className="range">
                                  <div className="range__wr">
                                    <div className="range__info is-square">
                                      <div className="range__value tabular-nums">
                                        {followers.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')}
                                      </div>
                                      <div className="rebuild-title">
                                        {t.calculator.followersLabel}
                                      </div>
                                    </div>
                                    <div className="range__track relative">
                                      <div
                                        className="range__fill"
                                        style={{ width: `${followersPct}%` }}
                                      />
                                      <div
                                        className="range__handle"
                                        style={{
                                          left: `${followersPct}%`,
                                          transform: 'translate(-50%, -50%)',
                                          top: '50%',
                                        }}
                                      >
                                        <img src={MP_ASSETS.calcHandle} alt="" />
                                      </div>
                                      <input
                                        type="range"
                                        aria-label="Creator audience size"
                                        className="mp-slider-input"
                                        min={currCfg.minClicks}
                                        max={currCfg.maxClicks}
                                        step={currCfg.stepClicks}
                                        value={followers}
                                        onChange={(e) => setFollowers(Number(e.target.value))}
                                      />
                                    </div>
                                  </div>
                                  <div className="range__count">
                                    <div className="range__value-text">1K</div>
                                    <div className="range__value-text">150K</div>
                                  </div>
                                </div>

                                {/* Slider 2: Avg Engagement Rate */}
                                <div className="range">
                                  <div className="range__wr">
                                    <div className="range__info is-square">
                                      <div className="range__value tabular-nums">
                                        {engagementRate.toFixed(1)}%
                                      </div>
                                      <div className="rebuild-title">{t.calculator.erLabel}</div>
                                    </div>
                                    <div className="range__track relative">
                                      <div
                                        className="range__fill"
                                        style={{ width: `${erPct}%` }}
                                      />
                                      <div
                                        className="range__handle"
                                        style={{
                                          left: `${erPct}%`,
                                          transform: 'translate(-50%, -50%)',
                                          top: '50%',
                                        }}
                                      >
                                        <img src={MP_ASSETS.calcHandle} alt="" />
                                      </div>
                                      <input
                                        type="range"
                                        aria-label="Average engagement rate"
                                        className="mp-slider-input"
                                        min={currCfg.minPrice}
                                        max={currCfg.maxPrice}
                                        step={currCfg.stepPrice}
                                        value={engagementRate}
                                        onChange={(e) => setEngagementRate(Number(e.target.value))}
                                      />
                                    </div>
                                  </div>
                                  <div className="range__count">
                                    <div className="range__value-text">2.0%</div>
                                    <div className="range__value-text">9.0%</div>
                                  </div>
                                </div>

                                {/* Slider 3: Campaigns per month */}
                                <div className="range">
                                  <div className="range__wr">
                                    <div className="range__info is-square">
                                      <div className="range__value tabular-nums">{campaignsPerMonth}</div>
                                      <div className="rebuild-title">{t.calculator.campaignsLabel}</div>
                                    </div>
                                    <div className="range__track relative">
                                      <div
                                        className="range__fill"
                                        style={{ width: `${postsPct}%` }}
                                      />
                                      <div
                                        className="range__handle"
                                        style={{
                                          left: `${postsPct}%`,
                                          transform: 'translate(-50%, -50%)',
                                          top: '50%',
                                        }}
                                      >
                                        <img src={MP_ASSETS.calcHandle} alt="" />
                                      </div>
                                      <input
                                        type="range"
                                        aria-label="Campaigns per month"
                                        className="mp-slider-input"
                                        min={currCfg.minPosts}
                                        max={currCfg.maxPosts}
                                        step={currCfg.stepPosts}
                                        value={campaignsPerMonth}
                                        onChange={(e) => setCampaignsPerMonth(Number(e.target.value))}
                                      />
                                    </div>
                                  </div>
                                  <div className="range__count">
                                    <div className="range__value-text">1</div>
                                    <div className="range__value-text">16</div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : (
                          /* BRANDS CALCULATOR (Matching SportIN Sweden Samarbetskalkylator) */
                          <div className="w-tab-content">
                            <div className="c-form__wr w-tab-pane w--tab-active" style={{ display: 'block' }}>
                              <div className="c-form__currency">
                                <div className="c-form__b-title">
                                  <h3 className="c-form__title">
                                    {brandStats.expectedPosts} {t.calculator.assetsLabel} · ~{brandStats.estimatedReachK}K {t.calculator.estReachLabel}
                                  </h3>
                                  <div className="w-layout-hflex flex-center tabular-nums">
                                    {currCfg.symbolPosition === 'prefix' && (
                                      <div className="c-form__value">{currCfg.symbol}</div>
                                    )}
                                    <div className="c-form__value">{brandStats.totalFormatted}</div>
                                    {currCfg.symbolPosition === 'suffix' && (
                                      <div className="c-form__value">{currCfg.symbol}</div>
                                    )}
                                  </div>
                                  <div className="mt-1 text-xs font-medium text-[#35445f]">
                                    {t.calculator.costPerReelLabel}:{' '}
                                    <strong className="text-black tabular-nums">
                                      {currCfg.symbolPosition === 'prefix' ? currCfg.symbol : ''}
                                      {brandStats.costPerVideoFormatted}
                                      {currCfg.symbolPosition === 'suffix' ? currCfg.symbol : ''}
                                    </strong>
                                  </div>
                                </div>
                              </div>

                              <div className="c-form__ranges">
                                {/* Brand Slider 1: Number of Creators */}
                                <div className="range">
                                  <div className="range__wr">
                                    <div className="range__info is-square">
                                      <div className="range__value tabular-nums">{brandCreatorsCount}</div>
                                      <div className="rebuild-title">{t.calculator.creatorsCountLabel}</div>
                                    </div>
                                    <div className="range__track relative">
                                      <div
                                        className="range__fill"
                                        style={{ width: `${brandCreatorsPct}%` }}
                                      />
                                      <div
                                        className="range__handle"
                                        style={{
                                          left: `${brandCreatorsPct}%`,
                                          transform: 'translate(-50%, -50%)',
                                          top: '50%',
                                        }}
                                      >
                                        <img src={MP_ASSETS.calcHandle} alt="" />
                                      </div>
                                      <input
                                        type="range"
                                        aria-label="Number of creators"
                                        className="mp-slider-input"
                                        min={2}
                                        max={45}
                                        step={1}
                                        value={brandCreatorsCount}
                                        onChange={(e) => setBrandCreatorsCount(Number(e.target.value))}
                                      />
                                    </div>
                                  </div>
                                  <div className="range__count">
                                    <div className="range__value-text">2</div>
                                    <div className="range__value-text">45</div>
                                  </div>
                                </div>

                                {/* Brand Slider 2: Publish Rate */}
                                <div className="range">
                                  <div className="range__wr">
                                    <div className="range__info is-square">
                                      <div className="range__value tabular-nums">{publishRatePct}%</div>
                                      <div className="rebuild-title">{t.calculator.publishRateLabel}</div>
                                    </div>
                                    <div className="range__track relative">
                                      <div
                                        className="range__fill"
                                        style={{ width: `${brandRatePct}%` }}
                                      />
                                      <div
                                        className="range__handle"
                                        style={{
                                          left: `${brandRatePct}%`,
                                          transform: 'translate(-50%, -50%)',
                                          top: '50%',
                                        }}
                                      >
                                        <img src={MP_ASSETS.calcHandle} alt="" />
                                      </div>
                                      <input
                                        type="range"
                                        aria-label="Expected publish rate"
                                        className="mp-slider-input"
                                        min={60}
                                        max={100}
                                        step={2}
                                        value={publishRatePct}
                                        onChange={(e) => setPublishRatePct(Number(e.target.value))}
                                      />
                                    </div>
                                  </div>
                                  <div className="range__count">
                                    <div className="range__value-text">60%</div>
                                    <div className="range__value-text">100%</div>
                                  </div>
                                </div>

                                {/* Brand Slider 3: Budget per creator */}
                                <div className="range">
                                  <div className="range__wr">
                                    <div className="range__info is-square">
                                      <div className="range__value tabular-nums">
                                        {Math.round(costPerCreatorSek * currCfg.rateFromSek)
                                          .toString()
                                          .replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')}
                                      </div>
                                      <div className="rebuild-title">{t.calculator.budgetPerCreatorLabel} ({currency})</div>
                                    </div>
                                    <div className="range__track relative">
                                      <div
                                        className="range__fill"
                                        style={{ width: `${brandCostPct}%` }}
                                      />
                                      <div
                                        className="range__handle"
                                        style={{
                                          left: `${brandCostPct}%`,
                                          transform: 'translate(-50%, -50%)',
                                          top: '50%',
                                        }}
                                      >
                                        <img src={MP_ASSETS.calcHandle} alt="" />
                                      </div>
                                      <input
                                        type="range"
                                        aria-label="Budget per creator"
                                        className="mp-slider-input"
                                        min={1500}
                                        max={15000}
                                        step={500}
                                        value={costPerCreatorSek}
                                        onChange={(e) => setCostPerCreatorSek(Number(e.target.value))}
                                      />
                                    </div>
                                  </div>
                                  <div className="range__count">
                                    <div className="range__value-text">Min</div>
                                    <div className="range__value-text">Max</div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10.5: VERIFIED BRAND & CREATOR REVIEWS (Before FAQ) */}
      <ReviewsSection />

      {/* SECTION 11: FAQ (#faq) */}
      <section id="faq" className="faq">
        <div className="padding-global">
          <div className="w-layout-blockcontainer container-large w-container">
            <div className="padding-section-100 is-calc">
              <div className="w-layout-grid faq__grid">
                {/* Left Sticky Info */}
                <div className="faq__left">
                  <div className="faq__label">
                    <div className="faq__logo flex items-center">
                      <MetapicLogo variant="dark" className="h-[22px] w-auto object-contain" />
                    </div>
                    <div className="dot-purple" />
                    <div className="faq__label-text">FAQ</div>
                  </div>
                  <div className="section-b-title">
                    <div className="who_h-wr">
                      <h2 className="section-title-48 is-faq">
                        {t.faq.heading}
                      </h2>
                    </div>
                    <div className="p3-16-regular text-color-subtitle_whitebg is-faq split-3">
                      {t.faq.subtitle}
                    </div>
                  </div>
                </div>

                {/* Right Accordion & Tabs */}
                <div className="faq__right">
                  <div className="f-tabs w-tabs">
                    <div className="f-tabs__menu w-tab-menu">
                      {(
                        [
                          { id: 'general', label: t.faq.tabGeneral, cls: '_1' },
                          { id: 'brands', label: t.faq.tabBrands, cls: '_2' },
                          { id: 'creators', label: t.faq.tabCreators, cls: '_3' },
                        ] as const
                      ).map((tab) => {
                        const active = faqTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                              setFaqTab(tab.id);
                              setOpenFaqIdx(0);
                            }}
                            className={`f-tabs__link ${tab.cls} w-inline-block w-tab-link cursor-pointer ${
                              active ? 'w--current' : ''
                            }`}
                          >
                            <div className="f-tabs__link-text">{tab.label}</div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="f-tabs__content w-tab-content">
                      <div className="f-tabs__pane w-tab-pane w--tab-active" style={{ display: 'block' }}>
                        <div className="f-tabs__pane-flex">
                          {faqItems.map((item, idx) => {
                            const isOpen = openFaqIdx === idx;
                            return (
                              <div key={item.q} className="f-drd w-dropdown">
                                <button
                                  type="button"
                                  aria-expanded={isOpen}
                                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                                  className="f-drd__toggle w-dropdown-toggle bg-transparent border-0 text-left cursor-pointer"
                                >
                                  <div className="f-drd__question">{item.q}</div>
                                  <div className="f-drd__icon">
                                    <div className="f-drd__icon-line _1" />
                                    <div
                                      className="f-drd__icon-line _2"
                                      style={{
                                        transform: isOpen ? 'rotate(90deg) scale(0)' : 'none',
                                        transition: 'transform 0.25s ease',
                                      }}
                                    />
                                  </div>
                                </button>

                                {isOpen && (
                                  <nav className="f-drd__list w-dropdown-list w--open" style={{ display: 'block' }}>
                                    <div className="f-drd__info">
                                      <p className="f-drd__answer">{item.a}</p>
                                    </div>
                                    <div className="f-drd__corner _1">
                                      <img src={MP_ASSETS.faqCorner1} alt="" />
                                    </div>
                                    <div className="f-drd__corner _2">
                                      <img src={MP_ASSETS.faqCorner2} alt="" />
                                    </div>
                                  </nav>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: CTA BANNER (.cta with LIVE footer.json LOTTIE) */}
      <section className="cta">
        <div className="padding-global">
          <div className="w-layout-blockcontainer container-large w-container">
            <div className="cta__padding">
              <div className="cta__wr">
                <div className="section-b-title">
                  <h2 className="section-title-48 text-color-black">
                    {t.ctaBanner.heading}
                  </h2>
                  <div className="mw-418">
                    <div className="p3-16-regular text-color-black">
                      {t.ctaBanner.subtitle}
                    </div>
                  </div>
                </div>

                <div className="div-block-50">
                  <button
                    type="button"
                    onClick={() => onOpenModal('signup-creator')}
                    className="btn pink-with-icon w-inline-block border-0 cursor-pointer"
                  >
                    <div className="btn__icon">
                      <img src={MP_ASSETS.ctaCameraIcon} alt="" className="img-100" />
                    </div>
                    <div>{t.ctaBanner.btnCreator}</div>
                  </button>
                </div>

                <div className="selfservice-btns">
                  <button
                    type="button"
                    onClick={() => onOpenModal('signup-brand')}
                    className="btn pink-with-icon w-inline-block border-0 cursor-pointer"
                  >
                    <div className="btn__icon">
                      <img src={MP_ASSETS.creatorBtnIcon} alt="" className="img-100" />
                    </div>
                    <div>{t.ctaBanner.btnBrand}</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenModal('book-demo')}
                    className="btn is-white w-inline-block border-0 cursor-pointer"
                  >
                    <div>{t.ctaBanner.btnMeeting}</div>
                  </button>
                </div>
              </div>

              {/* Exact Metapic Lottie footer.json graphic */}
              <div className="cta__bg">
                <div ref={lottieContainerRef} className="lottie-animation w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
