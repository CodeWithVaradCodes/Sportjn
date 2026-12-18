import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ModalFlowType, MP_ASSETS } from '../data/metapicExactData';
import { useLanguage } from '../i18n/LanguageContext';
import { AppRoute } from './Footer';
import { TwoDoorsPortal } from './TwoDoorsPortal';

interface AboutAndPartnersProps {
  onNavigate: (route: AppRoute) => void;
  onOpenModal: (flow: ModalFlowType) => void;
}

export function AboutAndPartners({ onNavigate, onOpenModal }: AboutAndPartnersProps) {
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

                {/* Clean Dual Cards: Heading & Paragraph aligned cleanly at top, CTA pinned at bottom */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-6">
                  {/* Card 1: For Brands */}
                  <a
                    href="/for-brands"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/for-brands');
                    }}
                    className="group relative rounded-[1.5rem] overflow-hidden min-h-[340px] sm:min-h-[390px] md:min-h-[430px] flex flex-col justify-between p-6 sm:p-8 no-underline bg-[#141720] shadow-[0_24px_54px_rgba(20,24,38,0.14)]"
                  >
                    <img
                      src={MP_ASSETS.aboutBrandsImg}
                      alt="For Brands equestrian campaign production on SportIN Sweden"
                      className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <img
                      src={MP_ASSETS.aboutBrandsBg}
                      alt=""
                      className="absolute inset-0 w-full h-full object-cover opacity-45 mix-blend-multiply pointer-events-none"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/80 via-black/45 to-black/75"
                    />

                    {/* Top Content: Tag + Heading + Clean Paragraph */}
                    <div className="relative z-10 max-w-[28rem]">
                      <span className="inline-flex items-center px-3.5 py-1 rounded-full border border-white/60 bg-white/15 backdrop-blur-md text-xs font-medium text-white">
                        {t.aboutHome.forBrandsTag}
                      </span>
                      <h3 className="mt-4 text-2xl sm:text-[1.75rem] font-semibold tracking-tight leading-snug text-white">
                        {t.aboutHome.forBrandsTitle}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-white/90">
                        {t.aboutHome.forBrandsDesc}
                      </p>
                    </div>

                    {/* Bottom Clean CTA Pill */}
                    <div className="relative z-10 pt-6">
                      <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#d391bd] group-hover:bg-[#b2759d] text-white text-xs sm:text-sm font-semibold transition-colors shadow-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                        <span>{t.aboutHome.forBrandsBtn}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </a>

                  {/* Card 2: For Creators */}
                  <a
                    href="/for-creators"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/for-creators');
                    }}
                    className="group relative rounded-[1.5rem] overflow-hidden min-h-[340px] sm:min-h-[390px] md:min-h-[430px] flex flex-col justify-between p-6 sm:p-8 no-underline bg-[#141720] shadow-[0_24px_54px_rgba(20,24,38,0.14)]"
                  >
                    <img
                      src={MP_ASSETS.aboutCreatorsImg}
                      alt="For Creators on SportIN Sweden roster"
                      className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <img
                      src={MP_ASSETS.aboutCreatorsBg}
                      alt=""
                      className="absolute inset-0 w-full h-full object-cover opacity-45 mix-blend-multiply pointer-events-none"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/80 via-black/45 to-black/75"
                    />

                    {/* Top Content: Tag + Heading + Clean Paragraph */}
                    <div className="relative z-10 max-w-[28rem]">
                      <span className="inline-flex items-center px-3.5 py-1 rounded-full border border-white/60 bg-white/15 backdrop-blur-md text-xs font-medium text-white">
                        {t.aboutHome.forCreatorsTag}
                      </span>
                      <h3 className="mt-4 text-2xl sm:text-[1.75rem] font-semibold tracking-tight leading-snug text-white">
                        {t.aboutHome.forCreatorsTitle}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-white/90">
                        {t.aboutHome.forCreatorsDesc}
                      </p>
                    </div>

                    {/* Bottom Clean CTA Pill */}
                    <div className="relative z-10 pt-6">
                      <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white group-hover:bg-[#f1f3f8] text-[#1c1c1c] text-xs sm:text-sm font-semibold transition-colors shadow-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1c1c1c]" />
                        <span>{t.aboutHome.forCreatorsBtn}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: KINETIC SCRUB TEXT WITH ANIMATED SPAN PILLS — "SportIN Sweden" + CTAs */}
      <section id="partners" ref={partnersRef} className="partners">
        <div className="padding-global">
          <div className="w-layout-blockcontainer container-865 w-container">
            <div className="partner__wr !h-auto py-16 md:py-24 flex-col gap-10">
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

              {/* Action CTA Buttons Directly Below "Turn your content into income — powered by SportIN Sweden" */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 px-4">
                <button
                  type="button"
                  onClick={() => onOpenModal('signup-creator')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#d391bd] hover:bg-[#b2759d] text-white text-sm font-semibold border-0 cursor-pointer transition-colors shadow-[0_12px_28px_rgba(211,145,189,0.3)]"
                >
                  <span>{t.hero.applyCreator}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal('book-demo')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#35445f] hover:bg-[#272f3f] text-white text-sm font-semibold border-0 cursor-pointer transition-colors shadow-[0_12px_28px_rgba(53,68,95,0.22)]"
                >
                  <span>{t.hero.bookBrand}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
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
