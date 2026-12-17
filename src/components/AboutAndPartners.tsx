import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { COLLAB_STEPS, ModalFlowType, MP_ASSETS } from '../data/metapicExactData';

interface AboutAndPartnersProps {
  onOpenModal: (flow: ModalFlowType) => void;
}

export function AboutAndPartners({ onOpenModal }: AboutAndPartnersProps) {
  const partnersRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: partnersProgress } = useScroll({
    target: partnersRef,
    offset: ['start 88%', 'center 45%'],
  });
  const pill1Width = useTransform(partnersProgress, [0.05, 0.55], ['0rem', '8.6875rem']);
  const pill2Width = useTransform(partnersProgress, [0.2, 0.72], ['0rem', '8.6875rem']);
  const wordOpacity = useTransform(partnersProgress, [0, 0.7], [0.22, 1]);

  // Desktop 300vh sticky scroll-driven #collaboration
  const collabRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: collabProgress } = useScroll({
    target: collabRef,
    offset: ['start start', 'end end'],
  });
  const [activeStep, setActiveStep] = useState(0);
  const [mobileStep, setMobileStep] = useState(0);
  const [progressPct, setProgressPct] = useState(33.3);

  useMotionValueEvent(collabProgress, 'change', (v) => {
    setProgressPct(Math.max(8, Math.min(100, v * 100)));
    if (v < 0.34) setActiveStep(0);
    else if (v < 0.68) setActiveStep(1);
    else setActiveStep(2);
  });

  // Auto-advance subtle dot timer only when untouched on mobile
  useEffect(() => {
    const id = setInterval(() => {
      setMobileStep((s) => (s + 1) % COLLAB_STEPS.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  const jumpToStep = (idx: number) => {
    setActiveStep(idx);
    const el = collabRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetScroll = top + scrollable * (idx === 0 ? 0.08 : idx === 1 ? 0.5 : 0.92);
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  const currentCollab = COLLAB_STEPS[activeStep];
  const currentMobile = COLLAB_STEPS[mobileStep];

  return (
    <>
      {/* SECTION 3: ABOUT (The Platform Where Content Meets Performance) */}
      <section id="about" className="about">
        <div className="padding-global">
          <div className="w-layout-blockcontainer container-large w-container">
            <div className="about__padding">
              <div className="about__wr">
                <div className="section-b-title is-about">
                  <motion.h2
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="section-title-48"
                  >
                    The Platform Where Content Meets Performance
                  </motion.h2>
                  <div className="head-wr">
                    <div className="p3-16-regular text-color-subtitle_whitebg">
                      Empowering creators to earn from their influence. Helping brands grow through real connections and transparent results.
                    </div>
                  </div>
                </div>

                {/* Exact .about__content expanding dual flex items */}
                <div className="w-layout-hflex about__content">
                  {/* Card 1: For Brands */}
                  <div className="about__item is-1">
                    <div className="item-btn-cursor is-about">
                      <button
                        type="button"
                        onClick={() => onOpenModal('book-demo')}
                        className="btn pink-with-dot w-inline-block border-0 cursor-pointer"
                      >
                        <div>Get Started</div>
                      </button>
                    </div>
                    <a
                      href="#why"
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenModal('book-demo');
                      }}
                      className="about__b-link w-inline-block"
                    >
                      <div className="about__item-wr">
                        <img
                          src={MP_ASSETS.aboutBrandsImg}
                          alt="For Brands campaign creative on SportIN Sweden"
                          className="img-about"
                        />
                        <div className="about__item-bg">
                          <img
                            src={MP_ASSETS.aboutBrandsBg}
                            alt=""
                            className="img-100--cover is-about"
                          />
                        </div>
                        <div className="about__item-cont">
                          <div className="about__item-info">
                            <div className="about__item-label">
                              <div className="about__text">For Brands</div>
                            </div>
                            <div className="about__item-group">
                              <div className="about__item-b">
                                <h3 className="about__item-title">
                                  Scale with trusted voices
                                </h3>
                              </div>
                              <p className="p3-16-regular">
                                Run creator campaigns with full transparency, measurable ROI, and creators who actually convert.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>

                  {/* Card 2: For Creators */}
                  <div className="about__item is-2">
                    <div className="item-btn-cursor is-about">
                      <button
                        type="button"
                        onClick={() => onOpenModal('signup-creator')}
                        className="btn white-with-dot w-inline-block border-0 cursor-pointer"
                      >
                        <div>Get Started</div>
                      </button>
                    </div>
                    <a
                      href="#collaboration"
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenModal('signup-creator');
                      }}
                      className="about__b-link w-inline-block"
                    >
                      <div className="about__item-wr">
                        <img
                          src={MP_ASSETS.aboutCreatorsImg}
                          alt="For Creators on SportIN Sweden"
                          className="img-about"
                        />
                        <div className="about__item-bg">
                          <img
                            src={MP_ASSETS.aboutCreatorsBg}
                            alt=""
                            className="img-100--cover is-about"
                          />
                        </div>
                        <div className="about__item-cont">
                          <div className="about__item-info">
                            <div className="about__item-label">
                              <div className="about__text">For Creators</div>
                            </div>
                            <div className="about__item-group">
                              <div className="about__item-b">
                                <h3 className="about__item-title">
                                  Monetize with authenticity
                                </h3>
                              </div>
                              <p className="p3-16-regular">
                                Share what you love and get paid for the impact you make — every click, every post, every time
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: PARTNERS KINETIC SCRUB TEXT WITH ANIMATED SPAN PILLS (#partners) */}
      <section id="partners" ref={partnersRef} className="partners">
        <div className="padding-global">
          <div className="w-layout-blockcontainer container-865 w-container">
            <div className="partner__wr">
              <div className="partners__title-wr">
                <motion.div
                  initial={{ opacity: 0.4, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="partners__text-b _1"
                >
                  <motion.div style={{ opacity: wordOpacity }} className="partners__title">
                    Turn your
                  </motion.div>
                  <motion.div
                    style={{ width: pill1Width }}
                    className="partners__title-b"
                  >
                    <div className="span-bg-1" />
                  </motion.div>
                  <motion.div style={{ opacity: wordOpacity }} className="partners__title">
                    content into
                  </motion.div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0.4, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.8, delay: 0.18, ease: 'easeOut' }}
                  className="partners__text-b _2"
                >
                  <motion.div style={{ opacity: wordOpacity }} className="partners__title">
                    <span>in</span>
                    <span className="gradient-1">come – in just</span>
                  </motion.div>
                  <motion.div
                    style={{ width: pill2Width }}
                    className="partners__title-b"
                  >
                    <div className="span-bg-2" />
                  </motion.div>
                  <motion.div style={{ opacity: wordOpacity }} className="partners__title">
                    three
                  </motion.div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0.4, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.8, delay: 0.34, ease: 'easeOut' }}
                  className="partners__text-b _3"
                >
                  <motion.div style={{ opacity: wordOpacity }} className="partners__title">
                    simple steps
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5A: DESKTOP STICKY 300VH THREE-STEP COLLABORATION (#collaboration) */}
      <section id="collaboration" ref={collabRef} className="collab is-dsktop">
        <div className="padding-global is-collab sticky top-0 h-screen">
          <div className="w-layout-blockcontainer container-large w-container h-full">
            <div className="collab__wr">
              <div className="collab_text-wr">
                <div className="collab_top">
                  <div className="collab__cont is-1">
                    <div className="mw-424">
                      <h2 className="collab__title">{currentCollab.title}</h2>
                    </div>
                    <div className="mw-238">
                      <p className="p3-16-regular is-collab">
                        {currentCollab.description}
                      </p>
                    </div>
                    <div className="c-slider__btn _2">
                      <button
                        type="button"
                        onClick={() => onOpenModal('signup-creator')}
                        className="btn with-dot is-progress w-inline-block border-0 cursor-pointer"
                      >
                        <div>Get Started</div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Exact Progress Bar with Clickable 01 / 02 / 03 */}
              <div className="collab__bar">
                <div className="progress">
                  <div className="progress__top-flex">
                    {COLLAB_STEPS.map((step, idx) => {
                      const active = activeStep === idx;
                      return (
                        <button
                          key={step.num}
                          type="button"
                          onClick={() => jumpToStep(idx)}
                          className={`div-block _${idx + 1} bg-transparent border-0 text-left cursor-pointer`}
                        >
                          <div className={`progress__top-wr _${idx + 1}`}>
                            <div
                              className="progress__top-active"
                              style={{ opacity: active ? 1 : 0.35 }}
                            >
                              {step.num} {step.shortLabel}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <div className="collab_pogress-wr">
                    <div
                      className="progress__line"
                      style={{
                        width: `${Math.max(progressPct, ((activeStep + 1) / 3) * 33.3)}%`,
                        transition: 'width 0.3s ease',
                      }}
                    />
                  </div>
                </div>

                <div className="c-slider__btn _1">
                  <button
                    type="button"
                    onClick={() => onOpenModal('signup-creator')}
                    className="btn with-dot is-progress w-inline-block border-0 cursor-pointer"
                  >
                    <div>Get Started</div>
                  </button>
                </div>
              </div>

              {/* Exact Phone Frame + Layered App Screen Images */}
              <div className="collab__img">
                <div className="collab__img-rel">
                  <img
                    src={MP_ASSETS.phoneFrame}
                    alt="Phone Frame"
                    className="img-100--h is-chat _1"
                  />
                  <div className="collab__img-wrap">
                    {COLLAB_STEPS.map((step, idx) => (
                      <div
                        key={step.num}
                        className={`collab__img-abs ${idx === 0 ? '_1' : ''}`}
                        style={{
                          opacity: activeStep === idx ? 1 : 0,
                          transition: 'opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
                          pointerEvents: activeStep === idx ? 'auto' : 'none',
                        }}
                      >
                        <img
                          src={step.phoneScreen}
                          alt={step.phoneAlt}
                          className="img-100--cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5B: MOBILE COLLAB SLIDER (.collab_mobile) */}
      <section className="collab_mobile">
        <div className="padding-global">
          <div className="w-layout-blockcontainer container-large w-container">
            <div className="collab__wr-2">
              <div className="c-slider w-slider" style={{ height: 'auto' }}>
                <div className="collab__cont-2">
                  <div className="mw-424-2 _1">
                    <h2 className="collab__title-2">{currentMobile.title}</h2>
                  </div>
                  <div className="mw-238-2 is-collab">
                    <p className="p3-16-regular is-collab">
                      {currentMobile.description}
                    </p>
                  </div>
                  <div className="c-slider__btn _2">
                    <button
                      type="button"
                      onClick={() => onOpenModal('signup-creator')}
                      className="btn-3 with-dot is-progress w-inline-block border-0 cursor-pointer"
                    >
                      <div>Get Started</div>
                    </button>
                  </div>
                </div>

                {/* Mobile Dots & Arrows */}
                <div className="flex items-center justify-between gap-2 my-4">
                  <button
                    type="button"
                    aria-label="Previous step"
                    onClick={() =>
                      setMobileStep((s) => (s - 1 + COLLAB_STEPS.length) % COLLAB_STEPS.length)
                    }
                    className="w-10 h-10 rounded-full bg-white flex items-center justify-center border-0 cursor-pointer"
                  >
                    <img src={MP_ASSETS.leftArrow} alt="Prev" className="w-4 h-4 object-contain" />
                  </button>

                  <div className="flex items-center gap-2">
                    {COLLAB_STEPS.map((st, idx) => (
                      <button
                        key={st.num}
                        type="button"
                        onClick={() => setMobileStep(idx)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold border-0 cursor-pointer ${
                          mobileStep === idx
                            ? 'bg-black text-white'
                            : 'bg-white/70 text-[#35445f]'
                        }`}
                      >
                        {mobileStep === idx ? st.shortLabel : st.num}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    aria-label="Next step"
                    onClick={() => setMobileStep((s) => (s + 1) % COLLAB_STEPS.length)}
                    className="w-10 h-10 rounded-full bg-white flex items-center justify-center border-0 cursor-pointer"
                  >
                    <img src={MP_ASSETS.rightArrow} alt="Next" className="w-4 h-4 object-contain" />
                  </button>
                </div>

                <div className="mx-auto max-w-[290px] relative">
                  <img
                    src={currentMobile.phoneScreen}
                    alt={currentMobile.phoneAlt}
                    className="w-full rounded-[2rem] shadow-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
