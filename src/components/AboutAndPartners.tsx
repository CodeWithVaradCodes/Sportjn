import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MP_ASSETS, SPORTIN_AGENCY } from '../data/metapicExactData';
import { PortalRoute, TwoDoorsPortal } from './TwoDoorsPortal';

interface AboutAndPartnersProps {
  onNavigate: (route: PortalRoute) => void;
}

export function AboutAndPartners({ onNavigate }: AboutAndPartnersProps) {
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
                    Where Horsemanship Meets Measurable Performance
                  </motion.h2>
                  <div className="head-wr">
                    <div className="p3-16-regular text-color-subtitle_whitebg">
                      Founded in {SPORTIN_AGENCY.foundedYear} in Skurup by elite rider {SPORTIN_AGENCY.founder} ({SPORTIN_AGENCY.legalEntity}). Specialized talent representation, UGC production, and horse-savvy casting.
                    </div>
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
                        <div>Explore For Brands</div>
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
                              <div className="about__text">For Brands</div>
                            </div>
                            <div className="about__item-group">
                              <div className="about__item-b">
                                <h3 className="about__item-title">
                                  Launch with riders who actually convert
                                </h3>
                              </div>
                              <p className="p3-16-regular">
                                Shortlists in 2–3 business days, {SPORTIN_AGENCY.metrics.avgEngagement} avg campaign engagement, and {SPORTIN_AGENCY.metrics.ugcAssetsDelivered} ad-ready equestrian &amp; sport assets.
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
                        onClick={() => onNavigate('/for-creators')}
                        className="btn white-with-dot w-inline-block border-0 cursor-pointer"
                      >
                        <div>Explore For Creators</div>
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
                              <div className="about__text">For Creators</div>
                            </div>
                            <div className="about__item-group">
                              <div className="about__item-b">
                                <h3 className="about__item-title">
                                  Grow your rider career with protection
                                </h3>
                              </div>
                              <p className="p3-16-regular">
                                Proactive Nordic pitching, {SPORTIN_AGENCY.metrics.contractValueGrowth} Year-1 contract value growth, and fair fee &amp; exclusivity terms around your competition calendar.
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

      {/* SECTION 4: KINETIC SCRUB TEXT WITH ANIMATED SPAN PILLS — "SportIN Sweden" replacing "three simple steps" */}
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
                    <span className="gradient-1">come — powered</span>
                  </motion.div>
                  <motion.div
                    style={{ width: pill2Width }}
                    className="partners__title-b"
                  >
                    <div className="span-bg-2" />
                  </motion.div>
                  <motion.div style={{ opacity: wordOpacity }} className="partners__title">
                    by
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
                    <span className="gradient-1">SportIN Sweden</span>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: TWO ANIMATED DOORS (For Creators / For Brands Portal) */}
      <TwoDoorsPortal onNavigate={onNavigate} />
    </>
  );
}
