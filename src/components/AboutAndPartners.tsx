import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { MP_ASSETS } from '../data/metapicExactData';
import { useLanguage } from '../i18n/LanguageContext';
import { AppRoute } from './Footer';
import { TwoDoorsPortal } from './TwoDoorsPortal';

interface AboutAndPartnersProps {
  onNavigate: (route: AppRoute) => void;
}

export function AboutAndPartners({ onNavigate }: AboutAndPartnersProps) {
  const { t } = useLanguage();
  const partnersRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: partnersProgress } = useScroll({
    target: partnersRef,
    offset: ['start 88%', 'center 45%'],
  });
  const pill1Width = useTransform(partnersProgress, [0.05, 0.55], ['0rem', '8.6875rem']);
  const pill2Width = useTransform(partnersProgress, [0.2, 0.72], ['0rem', '8.6875rem']);
  const wordOpacity = useTransform(partnersProgress, [0, 0.7], [0.22, 1]);

  return (
    <>
      {/* SECTION 3: ABOUT (Real SportIN Sweden Agency Positioning) */}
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
                    {t.aboutHome.title}
                  </motion.h2>
                  <div className="head-wr">
                    <div className="p3-16-regular text-color-subtitle_whitebg">
                      {t.aboutHome.subtitle}
                    </div>
                  </div>
                  <div className="mt-5 flex justify-center">
                    <button
                      type="button"
                      onClick={() => onNavigate('/about')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1c1c1c] hover:bg-[#35445f] text-white text-xs sm:text-sm font-semibold border-0 cursor-pointer transition-colors"
                    >
                      <span>{t.aboutHome.fullStoryBtn}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Dual Expanding Cards: For Brands & For Creators */}
                <div className="w-layout-hflex about__content">
                  {/* Card 1: For Brands */}
                  <div className="about__item is-1">
                    <div className="item-btn-cursor is-about">
                      <button
                        type="button"
                        onClick={() => onNavigate('/for-brands')}
                        className="btn pink-with-dot w-inline-block border-0 cursor-pointer"
                      >
                        <div>{t.aboutHome.forBrandsBtn}</div>
                      </button>
                    </div>
                    <a
                      href="/for-brands"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/for-brands');
                      }}
                      className="about__b-link w-inline-block"
                    >
                      <div className="about__item-wr">
                        <img
                          src={MP_ASSETS.aboutBrandsImg}
                          alt="For Brands equestrian campaign production on SportIN Sweden"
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
                              <div className="about__text">{t.aboutHome.forBrandsTag}</div>
                            </div>
                            <div className="about__item-group">
                              <div className="about__item-b">
                                <h3 className="about__item-title">
                                  {t.aboutHome.forBrandsTitle}
                                </h3>
                              </div>
                              <p className="p3-16-regular">{t.aboutHome.forBrandsDesc}</p>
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
                        onClick={() => onNavigate('/for-creators')}
                        className="btn white-with-dot w-inline-block border-0 cursor-pointer"
                      >
                        <div>{t.aboutHome.forCreatorsBtn}</div>
                      </button>
                    </div>
                    <a
                      href="/for-creators"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/for-creators');
                      }}
                      className="about__b-link w-inline-block"
                    >
                      <div className="about__item-wr">
                        <img
                          src={MP_ASSETS.aboutCreatorsImg}
                          alt="For Creators on SportIN Sweden roster"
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
                              <div className="about__text">{t.aboutHome.forCreatorsTag}</div>
                            </div>
                            <div className="about__item-group">
                              <div className="about__item-b">
                                <h3 className="about__item-title">
                                  {t.aboutHome.forCreatorsTitle}
                                </h3>
                              </div>
                              <p className="p3-16-regular">{t.aboutHome.forCreatorsDesc}</p>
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

      {/* SECTION 4: KINETIC SCRUB TEXT WITH ANIMATED SPAN PILLS — "SportIN Sweden" */}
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
                    {t.kinetic.line1a}
                  </motion.div>
                  <motion.div
                    style={{ width: pill1Width }}
                    className="partners__title-b"
                  >
                    <div className="span-bg-1" />
                  </motion.div>
                  <motion.div style={{ opacity: wordOpacity }} className="partners__title">
                    {t.kinetic.line1b}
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
                    <span className="gradient-1">{t.kinetic.line2a}</span>
                  </motion.div>
                  <motion.div
                    style={{ width: pill2Width }}
                    className="partners__title-b"
                  >
                    <div className="span-bg-2" />
                  </motion.div>
                  <motion.div style={{ opacity: wordOpacity }} className="partners__title">
                    {t.kinetic.line2b}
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
                    <span className="gradient-1">{t.kinetic.line3}</span>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: TWO ANIMATED DOORS (For Creators / For Brands 3D Zoom Portal) */}
      <TwoDoorsPortal onNavigate={onNavigate} />
    </>
  );
}
