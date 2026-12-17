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
  const [activeWhyIdx, setActiveWhyIdx] = useState(0);
  const [currency, setCurrency] = useState<CurrencyCode>('EUR');
  const [avgClicks, setAvgClicks] = useState<number>(CURRENCY_CONFIG.EUR.defaultClicks);
  const [clickPrice, setClickPrice] = useState<number>(CURRENCY_CONFIG.EUR.defaultPrice);
  const [postsPerWeek, setPostsPerWeek] = useState<number>(CURRENCY_CONFIG.EUR.defaultPosts);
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
    const cfg = CURRENCY_CONFIG[next];
    setAvgClicks(cfg.defaultClicks);
    setClickPrice(cfg.defaultPrice);
    setPostsPerWeek(cfg.defaultPosts);
  };

  // Exact Metapic calculator formula: average * price * posts * 4
  const formattedTotal = useMemo(() => {
    const total = Math.round(avgClicks * clickPrice * postsPerWeek * 4);
    return total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
  }, [avgClicks, clickPrice, postsPerWeek]);

  const pct = (val: number, min: number, max: number) =>
    Math.max(0, Math.min(100, ((val - min) / Math.max(0.0001, max - min)) * 100));

  const clicksPct = pct(avgClicks, currCfg.minClicks, currCfg.maxClicks);
  const pricePct = pct(clickPrice, currCfg.minPrice, currCfg.maxPrice);
  const postsPct = pct(postsPerWeek, currCfg.minPosts, currCfg.maxPosts);

  const faqItems = FAQ_DATA[faqTab];

  return (
    <>
      {/* SECTION 9: WHY CREATORS CHOOSE METAPIC (#why) */}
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
                  Why Creators Choose SportIN Sweden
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

      {/* SECTION 10: EARNINGS CALCULATOR (#calculator) */}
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
                    Earnings Calculator
                  </motion.h2>
                  <div className="p3-16-regular text-color-subtitle_whitebg split-3">
                    Estimate your potential earnings as a creator on SportIN Sweden
                  </div>
                </div>

                <div className="calculator__baner">
                  <div className="w-layout-grid calculator__grid">
                    {/* Left Visual Card */}
                    <div className="calculator__left">
                      <div className="calculator__left-info">
                        <h3 className="calculator__left-title">
                          Earn as a creator on SportIN Sweden
                        </h3>
                      </div>
                      <div className="calculation__logo flex items-center">
                        <MetapicLogo variant="dark" className="h-[26px] w-auto object-contain" />
                      </div>
                      <div className="calculation__b _2">
                        <img
                          src={MP_ASSETS.calcFloat2}
                          alt="Three friends smiling outdoors"
                        />
                      </div>
                      <div className="calculation__b _1">
                        <img
                          src={MP_ASSETS.calcFloat1}
                          alt="Creator holding pink skateboard outdoors"
                        />
                      </div>
                    </div>

                    {/* Right Interactive Controls */}
                    <div className="calculator__right">
                      <div className="tabs-7 w-tabs">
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

                        {/* Monthly Result + 3 Sliders */}
                        <div className="w-tab-content">
                          <div className="c-form__wr w-tab-pane w--tab-active" style={{ display: 'block' }}>
                            <div className="c-form__currency">
                              <div className="c-form__b-title">
                                <h3 className="c-form__title">
                                  Estimated earnings per month
                                </h3>
                                <div className="w-layout-hflex flex-center tabular-nums">
                                  {currCfg.symbolPosition === 'prefix' && (
                                    <div className="c-form__value">{currCfg.symbol}</div>
                                  )}
                                  <div className="c-form__value">{formattedTotal}</div>
                                  {currCfg.symbolPosition === 'suffix' && (
                                    <div className="c-form__value">{currCfg.symbol}</div>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div className="c-form__ranges">
                              {/* Slider 1: Average link clicks per post */}
                              <div className="range">
                                <div className="range__wr">
                                  <div className="range__info is-square">
                                    <div className="range__value tabular-nums">
                                      {avgClicks.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')}
                                    </div>
                                    <div className="rebuild-title">
                                      Average link clicks per post
                                    </div>
                                  </div>
                                  <div className="range__track relative">
                                    <div
                                      className="range__fill"
                                      style={{ width: `${clicksPct}%` }}
                                    />
                                    <div
                                      className="range__handle"
                                      style={{
                                        left: `${clicksPct}%`,
                                        transform: 'translate(-50%, -50%)',
                                        top: '50%',
                                      }}
                                    >
                                      <img
                                        src={MP_ASSETS.calcHandle}
                                        alt=""
                                      />
                                    </div>
                                    <input
                                      type="range"
                                      aria-label="Average link clicks per post"
                                      className="mp-slider-input"
                                      min={currCfg.minClicks}
                                      max={currCfg.maxClicks}
                                      step={currCfg.stepClicks}
                                      value={avgClicks}
                                      onChange={(e) => setAvgClicks(Number(e.target.value))}
                                    />
                                  </div>
                                </div>
                                <div className="range__count">
                                  <div className="range__value-text">0</div>
                                  <div className="range__value-text">5 000</div>
                                </div>
                              </div>

                              {/* Slider 2: Click price */}
                              <div className="range">
                                <div className="range__wr">
                                  <div className="range__info is-square">
                                    <div className="range__value tabular-nums">
                                      {clickPrice.toFixed(currency === 'SEK' ? 1 : 2)}
                                    </div>
                                    <div className="rebuild-title">Click price</div>
                                  </div>
                                  <div className="range__track relative">
                                    <div
                                      className="range__fill"
                                      style={{ width: `${pricePct}%` }}
                                    />
                                    <div
                                      className="range__handle"
                                      style={{
                                        left: `${pricePct}%`,
                                        transform: 'translate(-50%, -50%)',
                                        top: '50%',
                                      }}
                                    >
                                      <img
                                        src={MP_ASSETS.calcHandle}
                                        alt=""
                                      />
                                    </div>
                                    <input
                                      type="range"
                                      aria-label="Click price"
                                      className="mp-slider-input"
                                      min={currCfg.minPrice}
                                      max={currCfg.maxPrice}
                                      step={currCfg.stepPrice}
                                      value={clickPrice}
                                      onChange={(e) => setClickPrice(Number(e.target.value))}
                                    />
                                  </div>
                                </div>
                                <div className="range__count">
                                  <div className="range__value-text">0</div>
                                  <div className="range__value-text">{currCfg.maxPrice}</div>
                                </div>
                              </div>

                              {/* Slider 3: Post per week */}
                              <div className="range">
                                <div className="range__wr">
                                  <div className="range__info is-square">
                                    <div className="range__value tabular-nums">{postsPerWeek}</div>
                                    <div className="rebuild-title">Post per week</div>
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
                                      <img
                                        src={MP_ASSETS.calcHandle}
                                        alt=""
                                      />
                                    </div>
                                    <input
                                      type="range"
                                      aria-label="Post per week"
                                      className="mp-slider-input"
                                      min={currCfg.minPosts}
                                      max={currCfg.maxPosts}
                                      step={currCfg.stepPosts}
                                      value={postsPerWeek}
                                      onChange={(e) => setPostsPerWeek(Number(e.target.value))}
                                    />
                                  </div>
                                </div>
                                <div className="range__count">
                                  <div className="range__value-text">0</div>
                                  <div className="range__value-text">100</div>
                                </div>
                              </div>
                            </div>
                          </div>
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
                        What would you like to know?
                      </h2>
                    </div>
                    <div className="p3-16-regular text-color-subtitle_whitebg is-faq split-3">
                      Key information for creators and brands working with SportIN Sweden.
                    </div>
                  </div>
                </div>

                {/* Right Accordion & Tabs */}
                <div className="faq__right">
                  <div className="f-tabs w-tabs">
                    <div className="f-tabs__menu w-tab-menu">
                      {(
                        [
                          { id: 'general', label: 'General Questions', cls: '_1' },
                          { id: 'brands', label: 'For Brands', cls: '_2' },
                          { id: 'creators', label: 'For Creators', cls: '_3' },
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
                    Are you ready to start collaborating with your favorite brands?
                  </h2>
                  <div className="mw-418">
                    <div className="p3-16-regular text-color-black">
                      Join SportIN Sweden today and start connecting with the right brands and creators to drive real results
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
                    <div>Sign up as a Creator</div>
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
                    <div>Sign up as a Brand</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenModal('book-demo')}
                    className="btn is-white w-inline-block border-0 cursor-pointer"
                  >
                    <div>Book a Demo</div>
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
