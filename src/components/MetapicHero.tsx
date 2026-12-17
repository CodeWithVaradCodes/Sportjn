import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ModalFlowType, MP_ASSETS } from '../data/metapicExactData';

interface MetapicHeroProps {
  onOpenModal: (flow: ModalFlowType) => void;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const HERO_WORDS = ['Where', 'Creators', 'and', 'Brands', 'Grow', 'Together'];

export function MetapicHero({ onOpenModal }: MetapicHeroProps) {
  const orbitRefs = useRef<(HTMLDivElement | null)[]>([]);
  const productStageRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress: handProgress } = useScroll({
    target: productStageRef,
    offset: ['start 92%', 'start 28%'],
  });
  const handTranslateX = useTransform(handProgress, [0, 1], ['-38%', '-30%']);
  const handTranslateY = useTransform(handProgress, [0, 1], [120, 0]);
  const cornerOpacity = useTransform(handProgress, [0.35, 0.85], [0, 1]);

  // Exact Metapic GSAP orbital circular motion: radius = 10 + i*5, duration = 5 + i*1
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const boxes = orbitRefs.current.filter(Boolean) as HTMLDivElement[];
    const states = boxes.map((_, i) => ({
      radius: 10 + i * 5,
      speed: (Math.PI * 2) / ((5 + i * 1) * 1000),
      angle: ((i * 1.37) % 1) * Math.PI * 2,
    }));

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = now - lastTime;
      lastTime = now;
      boxes.forEach((el, i) => {
        const st = states[i];
        st.angle += st.speed * dt;
        const x = st.radius * Math.cos(st.angle);
        const y = st.radius * Math.sin(st.angle);
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div ref={productStageRef} className="b-header">
      {/* SECTION 1: HERO (#hero) */}
      <header id="hero" className="hero">
        <div className="padding-global">
          <div className="w-layout-blockcontainer container-large w-container">
            <div className="hero__padding !pt-[12vh] md:!pt-[13vh]">
              <div className="hero__wr !justify-start gap-6 md:gap-8">
                <div className="hero__b-top">
                  <h1 className="hero__title">
                    {HERO_WORDS.map((word, idx) => (
                      <span key={word} className="word inline-block mr-[0.26em]">
                        <motion.span
                          className="inline-block"
                          initial={{ opacity: 0, x: '1em' }}
                          animate={{ opacity: 1, x: '0em' }}
                          transition={{
                            duration: 0.6,
                            delay: 0.06 + idx * 0.04,
                            ease: EASE_OUT,
                          }}
                        >
                          {word}
                        </motion.span>
                      </span>
                    ))}
                  </h1>

                  <div className="margin-top is-hero">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 0.3, ease: EASE_OUT }}
                      className="p3-16-regular"
                    >
                      Join 100,000+ creators and trusted brands boosting their reach through performance-driven collaboration
                    </motion.div>
                  </div>

                  <div className="margin-top margin-1-5rem">
                    <div className="button-group">
                      <motion.div
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.38, ease: EASE_OUT }}
                        className="hero__btn _1"
                      >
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
                          <div>Sign up as a Creator</div>
                        </button>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.38, ease: EASE_OUT }}
                        className="hero__btn _2"
                      >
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
                          <div>SportIN Sweden for Brands</div>
                        </button>
                      </motion.div>
                    </div>
                  </div>
                </div>

                {/* Partnered Brands Strip in freed hero lower space (matches reference screenshot) */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.48, ease: EASE_OUT }}
                  className="w-full relative z-[4] mt-6 md:mt-10 border-t border-white/15 pt-5 pb-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_7%,black_93%,transparent_100%)]"
                >
                  <div className="sportin-marquee-track select-none">
                    {[0, 1, 2].map((dupIdx) => (
                      <div key={dupIdx} className="flex items-center shrink-0">
                        <span className="w-1 h-1 rounded-full bg-white/35 mx-7 md:mx-10 inline-block" aria-hidden="true" />
                        <span className="text-[#d9d9d9] font-black uppercase tracking-[-0.04em] text-[1.05rem] md:text-[1.22rem] scale-x-[0.82] origin-center whitespace-nowrap">
                          HANSBO SPORT
                        </span>
                        <span className="w-1 h-1 rounded-full bg-white/35 mx-7 md:mx-10 inline-block" aria-hidden="true" />
                        <span className="text-[#e5e5e5] font-extrabold lowercase tracking-[-0.03em] text-[1.15rem] md:text-[1.3rem] whitespace-nowrap">
                          uhip
                        </span>
                        <span className="w-1 h-1 rounded-full bg-white/35 mx-7 md:mx-10 inline-block" aria-hidden="true" />
                        <span className="text-[#e2e2e2] font-bold uppercase tracking-[0.06em] text-[0.95rem] md:text-[1.05rem] whitespace-nowrap">
                          HERBOX
                        </span>
                        <span className="w-1 h-1 rounded-full bg-white/35 mx-7 md:mx-10 inline-block" aria-hidden="true" />
                        <span className="text-[#e5e5e5] italic font-serif tracking-[0.01em] text-[1.1rem] md:text-[1.25rem] whitespace-nowrap">
                          PS of Sweden
                        </span>
                        <span className="w-1 h-1 rounded-full bg-white/35 mx-7 md:mx-10 inline-block" aria-hidden="true" />
                        <span className="text-[#e8e8e8] font-bold lowercase tracking-[-0.02em] text-[1.1rem] md:text-[1.22rem] whitespace-nowrap">
                          arla
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <div className="hero__b-bottom">
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.55, delay: 0.5, ease: EASE_OUT }}
                    className="hero__links"
                  >
                    <a
                      href="https://www.instagram.com/metapicuk/?hl=en"
                      target="_blank"
                      rel="noreferrer"
                      className="s-link"
                    >
                      Instagram
                    </a>
                    <div className="h-dot" />
                    <a
                      href="https://www.linkedin.com/company/metapic/?originalSubdomain=se"
                      target="_blank"
                      rel="noreferrer"
                      className="s-link"
                    >
                      LinkedIn
                    </a>
                  </motion.div>

                  <motion.a
                    href="#product"
                    aria-label="Scroll down"
                    initial={{ opacity: 0, y: -16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.5, ease: EASE_OUT }}
                    className="hero__arrow w-inline-block"
                  >
                    <img
                      src={MP_ASSETS.arrowDownButton}
                      alt="Scroll down arrow"
                    />
                  </motion.a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Exact Rotating Starburst Graphic */}
        <div className="hero__bg">
          <img
            src={MP_ASSETS.rotateStarburstSvg}
            alt="rotate-lg"
            className="logo-rotate"
          />
        </div>
      </header>

      {/* SECTION 2: ORBITING PRODUCT COLLAGE + STICKY HAND HOLDING VIDEO PHONE */}
      <section id="product" className="product">
        <div className="padding-global">
            <div className="w-layout-blockcontainer container-large w-container">
              <div className="product__wr">
                {/* Group b-1 */}
                <div className="product__b b-1">
                  <img
                    ref={(el) => {
                      orbitRefs.current[0] = el as unknown as HTMLDivElement;
                    }}
                    src={MP_ASSETS.prodPhoto1}
                    alt="Two smiling women, one wearing an orange sweater and the other a blue blouse, holding skincare products against a beige background."
                    className="box"
                  />
                  <div
                    ref={(el) => {
                      orbitRefs.current[1] = el;
                    }}
                    className="product__label b-1 box"
                  >
                    <img
                      src={MP_ASSETS.prodBrandXlash}
                      alt="Xlash logo with black text on a light green rounded square background."
                    />
                  </div>
                </div>

                {/* Group b-2 */}
                <div className="product__b b-2">
                  <div className="product__b-wr">
                    <div
                      ref={(el) => {
                        orbitRefs.current[2] = el;
                      }}
                      className="product__label b-2 _1 box"
                    >
                      <img
                        src={MP_ASSETS.prodBrandDyson}
                        alt="Dyson brand logo in black lowercase letters on a light blue rounded square background."
                      />
                    </div>
                    <div
                      ref={(el) => {
                        orbitRefs.current[3] = el;
                      }}
                      className="product__label b-2 _2 box"
                    >
                      <img
                        src={MP_ASSETS.prodPhoto2}
                        alt="Two young adults, a man and woman, smiling while looking at a tablet together on a couch."
                      />
                    </div>
                    <div
                      ref={(el) => {
                        orbitRefs.current[4] = el;
                      }}
                      className="product__label b-2 _3 box"
                    >
                      <img
                        src={MP_ASSETS.prodBrandAdidas}
                        alt="Adidas logo on a pink rounded square background."
                      />
                    </div>
                  </div>
                </div>

                {/* Group b-3 */}
                <div className="product__b b-3">
                  <div className="product__b-wr">
                    <div
                      ref={(el) => {
                        orbitRefs.current[5] = el;
                      }}
                      className="product__label b-3 _1 box"
                    >
                      <img
                        src={MP_ASSETS.prodBrandAsos}
                        alt="ASOS brand logo in black on a light purple background."
                      />
                    </div>
                    <div
                      ref={(el) => {
                        orbitRefs.current[6] = el;
                      }}
                      className="product__label b-3 _2 box"
                    >
                      <img
                        src={MP_ASSETS.prodPhoto3}
                        alt="Group of four diverse young adults smiling and wearing fashionable sunglasses against a light background."
                      />
                    </div>
                    <div
                      ref={(el) => {
                        orbitRefs.current[7] = el;
                      }}
                      className="product__label b-3 _3 box"
                    >
                      <img
                        src={MP_ASSETS.prodBrandNordicNest}
                        alt="Nordic Nest brand logo with black text on a beige rounded square background."
                      />
                    </div>
                  </div>
                </div>

                {/* Group b-4 */}
                <div className="product__b b-4">
                  <div className="product__b-wr">
                    <div
                      ref={(el) => {
                        orbitRefs.current[8] = el;
                      }}
                      className="product__label b-4 _1 box"
                    >
                      <img
                        src={MP_ASSETS.prodBrandLyko}
                        alt="LYKO brand logo with white text on a light blue background."
                      />
                    </div>
                    <div
                      ref={(el) => {
                        orbitRefs.current[9] = el;
                      }}
                      className="product__label b-4 _2 box"
                    >
                      <img
                        src={MP_ASSETS.prodPhoto4}
                        alt="Young man in a green shirt holding and looking at a mint green smartphone."
                      />
                    </div>
                    <div
                      ref={(el) => {
                        orbitRefs.current[10] = el;
                      }}
                      className="product__label b-4 _3 box"
                    >
                      <img
                        src={MP_ASSETS.prodBrandNike}
                        alt="Nike brand logo on a light green rounded square background."
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Exact Sticky Floating Hand Holding Video Phone + Pink Corner SVG */}
        <motion.div
          className="main-img"
          style={{
            x: handTranslateX,
            y: handTranslateY,
          }}
        >
          <div className="main-img__wr">
            <img
              src={MP_ASSETS.handPhone}
              alt="Hand holding a black smartphone with a blank screen facing forward."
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
            <div className="product__bg-video w-background-video w-background-video-atom">
              <video
                autoPlay
                loop
                muted
                playsInline
                poster={MP_ASSETS.productVideoPoster}
                style={{
                  backgroundImage: `url("${MP_ASSETS.productVideoPoster}")`,
                  objectFit: 'cover',
                  width: '100%',
                  height: '100%',
                }}
              >
                <source src={MP_ASSETS.productVideoMp4} type="video/mp4" />
              </video>
            </div>
          </div>
        </motion.div>
    </div>
  );
}
