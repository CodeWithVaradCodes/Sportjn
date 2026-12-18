import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ModalFlowType, MP_ASSETS, SPORTIN_AGENCY } from '../data/metapicExactData';
import { PartnerLogosMarquee } from './PartnerLogosMarquee';
import {
  FeedMetricsOverlay,
  FeedStage,
  PhoneFeedScreen,
} from './StepIntoFeedShowcase';

interface MetapicHeroProps {
  onOpenModal: (flow: ModalFlowType) => void;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function MetapicHero({ onOpenModal }: MetapicHeroProps) {
  const prefersReduced = useReducedMotion();
  const productSectionRef = useRef<HTMLElement | null>(null);
  const inProductView = useInView(productSectionRef, { amount: 0.25 });
  const [feedStage, setFeedStage] = useState<FeedStage>('splash');
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 992 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 992px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress: handProgress } = useScroll({
    target: productSectionRef,
    offset: ['start 98%', 'start 28%'],
  });
  const handTranslateX = useTransform(
    handProgress,
    [0, 1],
    isDesktop ? ['-33%', '-30%'] : ['0%', '0%']
  );
  const handTranslateY = useTransform(
    handProgress,
    [0, 1],
    [isDesktop ? 215 : 165, 0]
  );
  const handScale = useTransform(handProgress, [0, 1], [0.97, 1]);
  const cornerOpacity = useTransform(handProgress, [0.45, 0.9], [0, 1]);

  // Sequence when user scrolls into Page 2 ("Step into the feed"):
  // splash (pink sportin SWEDEN screen) -> grey IG skeletons -> brand reveal -> max 4 glassified metrics
  useEffect(() => {
    if (!inProductView) {
      setFeedStage('splash');
      return;
    }

    const t1 = window.setTimeout(() => setFeedStage('skeleton'), 550);
    const t2 = window.setTimeout(() => setFeedStage('brand'), 1550);
    const t3 = window.setTimeout(() => setFeedStage('metrics'), 1950);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [inProductView]);

  return (
    <div className="b-header !h-auto">
      {/* SECTION 1: HERO (#hero) */}
      <header id="hero" className="hero">
        <div className="padding-global">
          <div className="w-layout-blockcontainer container-large w-container">
            <div className="hero__padding !pt-[9.5vh] md:!pt-[11vh]">
              <div className="hero__wr !justify-start gap-3.5 md:gap-4">
                <div className="hero__b-top">
                  <div className="overflow-hidden">
                    <motion.h1
                      initial={prefersReduced ? false : { opacity: 0, y: 36 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.72, ease: EASE_OUT }}
                      className="hero__title"
                    >
                      Where Equestrian Voices and Brands Grow Together
                    </motion.h1>
                  </div>

                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.14, ease: EASE_OUT }}
                    className="margin-top is-hero"
                  >
                    <div className="p3-16-regular">
                      Representing {SPORTIN_AGENCY.metrics.representedCreators} contracted riders, UGC creators, and horse-savvy models delivering {SPORTIN_AGENCY.metrics.avgEngagement} average engagement across {SPORTIN_AGENCY.metrics.ugcAssetsDelivered} Nordic campaigns
                    </div>
                  </motion.div>

                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.24, ease: EASE_OUT }}
                    className="margin-top margin-1-5rem"
                  >
                    <div className="button-group">
                      <div className="hero__btn _1">
                        <button
                          type="button"
                          onClick={() => onOpenModal('signup-creator')}
                          className="btn pink-with-icon w-inline-block border-0 cursor-pointer"
                        >
                          <div className="btn__icon">
                            <img
                              src={MP_ASSETS.creatorBtnIcon}
                              alt=""
                              className="img-100"
                            />
                          </div>
                          <div>Apply as a Creator</div>
                        </button>
                      </div>

                      <div className="hero__btn _2">
                        <button
                          type="button"
                          onClick={() => onOpenModal('book-demo')}
                          className="btn gray-with-icon w-inline-block border-0 cursor-pointer"
                        >
                          <div className="btn__icon">
                            <img
                              src={MP_ASSETS.brandBtnIcon}
                              alt=""
                              className="image-8 img-100"
                            />
                          </div>
                          <div>Book a Brand Campaign</div>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Partnered Brands Rotating Belt */}
                <PartnerLogosMarquee />

                <motion.div
                  initial={prefersReduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.42 }}
                  className="hero__b-bottom"
                >
                  <div className="hero__links">
                    <a
                      href={SPORTIN_AGENCY.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="s-link"
                    >
                      Instagram
                    </a>
                    <div className="h-dot" />
                    <a
                      href="#collaboration"
                      className="s-link"
                    >
                      {SPORTIN_AGENCY.city}
                    </a>
                  </div>

                  <a
                    href="#product"
                    aria-label="Scroll down"
                    className="hero__arrow w-inline-block"
                  >
                    <img
                      src={MP_ASSETS.arrowDownButton}
                      alt="Scroll down arrow"
                    />
                  </a>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Continuous Smooth Rotating Starburst Background (Metapic Kinetic Motion) */}
        <motion.div
          className="hero__bg"
          initial={prefersReduced ? false : { opacity: 0, scale: 0.88 }}
          animate={
            prefersReduced
              ? { opacity: 1, scale: 1 }
              : {
                  opacity: 1,
                  scale: [1, 1.035, 1],
                  rotate: [0, 360],
                }
          }
          transition={{
            opacity: { duration: 0.9, ease: EASE_OUT },
            scale: { duration: 12, repeat: Infinity, ease: 'easeInOut' },
            rotate: { duration: 40, repeat: Infinity, ease: 'linear' },
          }}
        >
          <img
            src={MP_ASSETS.rotateStarburstSvg}
            alt="SportIN Sweden starburst background"
            className="w-full h-full object-contain"
          />
        </motion.div>
      </header>

      {/* SECTION 2: PAGE 2 ("Step into the feed") + INSTAGRAM FEED PHONE + MAX 4 METRICS */}
      <section ref={productSectionRef} id="product" className="product bg-white">
        <div className="padding-global">
          <div className="w-layout-blockcontainer container-large w-container">
            <div className="product__wr !h-auto min-h-screen flex flex-col items-center justify-start pt-14 md:pt-20 pb-[340px] lg:pb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inProductView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
                className="text-center max-w-[38rem] mx-auto px-4"
              >
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#35445f] mb-2">
                  SportIN Sweden · Verified Campaign Feed
                </div>
                <h2 className="section-title-48 text-black">
                  Step into the feed
                </h2>
                <p className="p3-16-regular text-color-subtitle_whitebg mt-2">
                  See how {SPORTIN_AGENCY.brandName} launches equestrian and lifestyle partners natively inside Nordic rider feeds with measurable conversion.
                </p>
              </motion.div>

              {/* Max 4 Animated Frosted-Glass Performance Metrics surrounding the center hand phone */}
              <FeedMetricsOverlay stage={feedStage} />
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Hand Holding Smartphone: rises from bottom on load -> glides & transforms into IG feed on scroll */}
      <motion.div
        className="main-img"
        style={{
          x: handTranslateX,
          y: handTranslateY,
          scale: handScale,
        }}
      >
        <motion.div
          className="main-img__wr"
          initial={prefersReduced ? false : { y: 260, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.95, delay: 0.2, ease: EASE_OUT }}
        >
          <img
            src={MP_ASSETS.handPhone}
            alt="Hand holding a black smartphone showing SportIN Sweden feed"
            className="img-hand"
          />
          <motion.div
            className="main-img__corner"
            style={{ opacity: cornerOpacity }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 110 109" fill="none">
              <path
                d="M101.404 9H42.4795C23.9893 9 9 23.9893 9 42.4796V100.734"
                stroke="currentColor"
                strokeWidth="16.0702"
                strokeLinecap="round"
                className="path-pink"
              />
            </svg>
          </motion.div>
          <div className="product__bg-video overflow-hidden">
            <PhoneFeedScreen stage={feedStage} />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
