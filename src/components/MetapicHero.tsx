import { ReactNode, useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ModalFlowType, MP_ASSETS } from '../data/metapicExactData';
import { useLanguage } from '../i18n/LanguageContext';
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

function HoverPeekBubbleButton({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!hovered || prefersReduced) {
      setGaze({ x: 0, y: 0 });
      return;
    }

    const handleMove = (e: MouseEvent) => {
      const rect = wrapRef.current?.getBoundingClientRect();
      if (!rect) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top - 10;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const maxOffset = 2.6;
      const factor = Math.min(1, dist / 90);
      setGaze({
        x: (dx / dist) * maxOffset * factor,
        y: (dy / dist) * maxOffset * factor,
      });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [hovered, prefersReduced]);

  return (
    <div
      ref={wrapRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`${className} relative !overflow-visible`}
    >
      {/* Clipped Peek Stage Right Behind/Above Button Top Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[28px] left-1/2 -translate-x-1/2 w-16 h-[32px] overflow-hidden z-[4] flex items-end justify-center"
      >
        <motion.div
          initial={false}
          animate={{ y: hovered ? 3 : 34 }}
          transition={{ duration: 0.24, ease: 'linear' }}
          className="w-11 h-9 rounded-t-full bg-gradient-to-b from-[#7cc4ff] via-[#3b82f6] to-[#1d4ed8] border border-[#bfdbfe]/80 shadow-[0_6px_18px_rgba(37,99,235,0.45),inset_0_2px_4px_rgba(255,255,255,0.6)] flex items-start justify-center pt-2 gap-1.5"
        >
          {[0, 1].map((eye) => (
            <span
              key={eye}
              className="w-[11px] h-[11px] rounded-full bg-white shadow-inner flex items-center justify-center overflow-hidden"
            >
              <span
                className="w-[5.5px] h-[5.5px] rounded-full bg-[#0f172a] transition-transform duration-75 ease-out"
                style={{
                  transform: `translate3d(${gaze.x.toFixed(2)}px, ${gaze.y.toFixed(2)}px, 0)`,
                }}
              />
            </span>
          ))}
        </motion.div>
      </div>

      {/* Opaque Interactive CTA Button sits above the peeking mascot */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function MetapicHero({ onOpenModal }: MetapicHeroProps) {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const productSectionRef = useRef<HTMLElement | null>(null);
  const starburstRef = useRef<HTMLDivElement | null>(null);
  const inProductView = useInView(productSectionRef, { amount: 0.25 });
  const [feedStage, setFeedStage] = useState<FeedStage>('splash');
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 992 : true
  );

  // Guaranteed continuous 60fps starburst rotation via requestAnimationFrame
  useEffect(() => {
    let rafId = 0;
    let angle = 0;
    let lastTs = performance.now();
    const degPerSec = 16;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      angle = (angle + degPerSec * dt) % 360;
      if (starburstRef.current) {
        starburstRef.current.style.transform = `rotate(${angle.toFixed(2)}deg)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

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
    [isDesktop ? 215 : 140, 0]
  );
  const handScale = useTransform(handProgress, [0, 1], [0.97, 1]);
  const cornerOpacity = useTransform(handProgress, [0.45, 0.9], [0, 1]);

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
            <div className="hero__padding !pt-[6.75rem] sm:!pt-[7.25rem] lg:!pt-[11vh]">
              <div className="hero__wr !justify-start gap-3.5 md:gap-4">
                <div className="hero__b-top">
                  <div className="overflow-hidden">
                    <motion.h1
                      initial={prefersReduced ? false : { opacity: 0, y: 36 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.72, ease: EASE_OUT }}
                      className="hero__title"
                    >
                      {t.hero.title}
                    </motion.h1>
                  </div>

                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.14, ease: EASE_OUT }}
                    className="margin-top is-hero"
                  >
                    <div className="p3-16-regular">{t.hero.subtitle}</div>
                  </motion.div>

                  <motion.div
                    initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.24, ease: EASE_OUT }}
                    className="margin-top margin-1-5rem"
                  >
                    <div className="button-group !overflow-visible">
                      <HoverPeekBubbleButton className="hero__btn _1">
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
                          <div>{t.hero.applyCreator}</div>
                        </button>
                      </HoverPeekBubbleButton>

                      <HoverPeekBubbleButton className="hero__btn _2">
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
                          <div>{t.hero.bookBrand}</div>
                        </button>
                      </HoverPeekBubbleButton>
                    </div>
                  </motion.div>
                </div>

                {/* Partnered Brands Continuous Rotating Belt */}
                <PartnerLogosMarquee />

                <motion.div
                  initial={prefersReduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.42 }}
                  className="hero__b-bottom"
                >
                  <div className="hero__links">
                    <a
                      href="https://www.instagram.com/sportinsweden.se/"
                      target="_blank"
                      rel="noreferrer"
                      className="s-link"
                    >
                      {t.hero.instagram}
                    </a>
                    <div className="h-dot" />
                    <a href="#collaboration" className="s-link">
                      {t.hero.scrollMore}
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

        {/* Smaller, lighter-grey radial starburst continuously rotating via rAF */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-[19%] md:-bottom-[23%] z-[1] flex items-center justify-center"
        >
          <div
            ref={starburstRef}
            className="w-[46vh] h-[46vh] md:w-[56vh] md:h-[56vh] will-change-transform"
          >
            <svg
              viewBox="0 0 1188 1188"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
            >
              <g>
                <path
                  d="M608.643 1067.84C656.851 1001.5 729.886 825.64 766.966 735.399C768.364 731.19 771.073 727.545 774.705 724.999C778.336 722.46 782.688 721.15 787.114 721.279C791.547 721.408 795.817 722.963 799.293 725.705C802.768 728.454 805.273 732.249 806.421 736.526L925.703 1082.57C926.612 1085.2 926.999 1087.98 926.836 1090.75C926.667 1093.52 925.961 1096.24 924.745 1098.74C923.53 1101.23 921.833 1103.46 919.749 1105.31C917.672 1107.15 915.248 1108.56 912.621 1109.46L687.858 1186.83C682.916 1188.54 677.521 1188.37 672.707 1186.33C667.893 1184.29 664.005 1180.55 661.795 1175.81C647.699 1146.21 629.908 1118.52 608.848 1093.39C605.944 1089.78 604.345 1085.29 604.307 1080.65C604.27 1076.02 605.798 1071.5 608.643 1067.84Z"
                  fill="#9ca3af"
                  fillOpacity="0.42"
                />
                <path
                  d="M269.33 939.375C350.296 926.599 526.855 853.866 616.37 816.265C620.342 814.282 624.849 813.631 629.22 814.418C633.591 815.199 637.592 817.378 640.626 820.616C643.66 823.861 645.566 827.995 646.059 832.415C646.551 836.827 645.604 841.28 643.359 845.116L483.075 1174.27C481.91 1176.8 480.244 1179.07 478.175 1180.95C476.105 1182.82 473.676 1184.25 471.038 1185.16C468.398 1186.06 465.603 1186.42 462.82 1186.21C460.038 1186 457.326 1185.24 454.85 1183.95L241.414 1079.9C236.678 1077.65 232.976 1073.68 231.062 1068.8C229.148 1063.92 229.166 1058.49 231.113 1053.63C241.923 1022.74 248.843 990.622 251.715 958.024C252.111 953.38 254.068 949.008 257.267 945.621C260.466 942.24 264.718 940.034 269.33 939.375Z"
                  fill="#9ca3af"
                  fillOpacity="0.42"
                />
                <path
                  d="M120.171 608.577C186.51 656.894 362.451 729.833 452.584 766.919C456.529 768.582 459.88 771.392 462.196 774.997C464.513 778.595 465.686 782.811 465.564 787.087C465.441 791.364 464.027 795.505 461.508 798.967C458.99 802.43 455.485 805.05 451.452 806.482L105.544 925.676C102.919 926.586 100.142 926.966 97.3692 926.803C94.5967 926.64 91.884 925.927 89.3872 924.712C86.8896 923.497 84.6562 921.8 82.8151 919.722C80.9748 917.638 79.5621 915.215 78.6585 912.594L1.29795 688.11C-0.54018 683.182 -0.422059 677.732 1.6274 672.885C3.67687 668.039 7.50307 664.161 12.3207 662.045C41.9225 648 69.6148 630.24 94.7284 609.196C98.2876 606.258 102.729 604.599 107.343 604.487C111.956 604.375 116.474 605.816 120.171 608.577Z"
                  fill="#9ca3af"
                  fillOpacity="0.42"
                />
                <path
                  d="M248.624 269.33C261.397 350.305 334.225 526.264 372.235 616.304C374.234 620.268 374.899 624.773 374.13 629.146C373.362 633.519 371.201 637.526 367.97 640.572C364.739 643.618 360.612 645.538 356.201 646.047C351.792 646.556 347.335 645.627 343.495 643.398L14.4827 483.099C9.45915 480.636 5.61742 476.28 3.80198 470.988C1.98654 465.695 2.34508 459.899 4.79913 454.87L108.84 241.412C111.197 236.749 115.191 233.12 120.056 231.219C124.922 229.319 130.317 229.279 135.21 231.109C166.035 242.006 198.124 248.93 230.7 251.713C235.212 252.261 239.416 254.286 242.659 257.472C245.9 260.659 247.998 264.828 248.624 269.33Z"
                  fill="#9ca3af"
                  fillOpacity="0.42"
                />
                <path
                  d="M579.388 120.156C531.076 186.502 458.145 362.358 421.062 452.604C419.668 456.811 416.956 460.457 413.326 463C409.697 465.543 405.344 466.847 400.914 466.72C396.484 466.593 392.215 465.04 388.737 462.294C385.259 459.546 382.76 455.751 381.61 451.471C349.368 358.135 283.646 167.34 262.324 105.321C261.357 102.708 260.931 99.9257 261.07 97.1424C261.21 94.3591 261.911 91.6335 263.135 89.1292C264.357 86.6256 266.075 84.3955 268.185 82.5748C270.294 80.7541 272.751 79.3801 275.406 78.5363L499.864 1.16768C504.802 -0.546406 510.2 -0.368143 515.015 1.66804C519.828 3.70422 523.717 7.45351 525.926 12.1908C540.023 41.79 557.814 69.4831 578.873 94.6076C581.822 98.1865 583.475 102.656 583.569 107.292C583.663 111.929 582.19 116.461 579.388 120.156Z"
                  fill="#9ca3af"
                  fillOpacity="0.42"
                />
                <path
                  d="M918.704 248.623C837.635 261.398 661.178 334.131 571.662 371.733C567.695 373.337 563.335 373.705 559.154 372.787C554.974 371.868 551.17 369.708 548.24 366.588C545.31 363.468 543.392 359.536 542.737 355.306C542.082 351.076 542.721 346.747 544.57 342.887L704.857 13.9421C707.335 8.91084 711.707 5.06764 717.016 3.25289C722.324 1.43814 728.142 1.79949 733.179 4.25816L946.619 108.309C951.357 110.555 955.057 114.523 956.971 119.404C958.886 124.284 958.865 129.712 956.917 134.579C946.062 165.454 939.138 197.576 936.314 230.183C935.879 234.787 933.897 239.111 930.706 242.456C927.509 245.801 923.28 247.974 918.704 248.623Z"
                  fill="#9ca3af"
                  fillOpacity="0.42"
                />
                <path
                  d="M1067.76 579.32C1001.53 531.106 825.579 458.167 735.345 421.079C731.401 419.41 728.061 416.586 725.753 412.981C723.445 409.375 722.284 405.156 722.413 400.877C722.549 396.597 723.974 392.459 726.5 389.004C729.032 385.549 732.542 382.941 736.581 381.52L1082.49 262.325C1085.11 261.415 1087.89 261.032 1090.67 261.197C1093.44 261.363 1096.14 262.074 1098.64 263.289C1101.14 264.504 1103.37 266.2 1105.22 268.28C1107.06 270.36 1108.47 272.782 1109.38 275.409L1186.74 499.891C1188.54 504.808 1188.41 510.23 1186.36 515.053C1184.31 519.876 1180.51 523.737 1175.71 525.852C1146.11 539.949 1118.42 557.742 1093.31 578.804C1089.72 581.753 1085.26 583.408 1080.62 583.501C1075.98 583.594 1071.45 582.121 1067.76 579.32Z"
                  fill="#9ca3af"
                  fillOpacity="0.42"
                />
                <path
                  d="M939.409 918.67C926.633 837.696 853.805 661.736 815.796 571.696C813.8 567.731 813.135 563.227 813.902 558.854C814.669 554.481 816.828 550.474 820.059 547.428C823.291 544.382 827.418 542.462 831.831 541.953C836.236 541.443 840.696 542.372 844.532 544.602L1173.55 704.905C1178.55 707.383 1182.38 711.741 1184.19 717.029C1186 722.311 1185.66 728.095 1183.23 733.132L1079.29 946.585C1076.92 951.235 1072.93 954.846 1068.07 956.747C1063.21 958.648 1057.82 958.696 1052.92 956.89C1022.1 945.994 990.011 939.07 957.433 936.287C952.905 935.757 948.675 933.748 945.417 930.557C942.152 927.366 940.04 923.185 939.409 918.67Z"
                  fill="#9ca3af"
                  fillOpacity="0.42"
                />
              </g>
            </svg>
          </div>
        </div>
      </header>

      {/* SECTION 2: PAGE 2 ("Step into the feed") + INSTAGRAM FEED PHONE + MAX 4 METRICS */}
      <section ref={productSectionRef} id="product" className="product bg-white">
        <div className="padding-global">
          <div className="w-layout-blockcontainer container-large w-container">
            <div className="product__wr !h-auto lg:min-h-screen flex flex-col items-center justify-start pt-14 md:pt-20 pb-14 lg:pb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inProductView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
                className="text-center max-w-[38rem] mx-auto px-4"
              >
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#35445f] mb-2">
                  {t.feed.kicker}
                </div>
                <h2 className="section-title-48 text-black">{t.feed.heading}</h2>
                <p className="p3-16-regular text-color-subtitle_whitebg mt-2">
                  {t.feed.subheading}
                </p>
              </motion.div>

              {/* Clean self-contained interactive phone preview for Mobile & Tablet (hand phone hidden on <lg) */}
              <div className="lg:hidden relative mt-8 mb-4 w-[248px] sm:w-[272px] h-[488px] sm:h-[526px] mx-auto">
                <div className="relative w-full h-full rounded-[2.6rem] border-[3px] border-[#0e1116] ring-[1.5px] ring-black/15 bg-[#0e1116] shadow-[0_24px_56px_rgba(20,25,40,0.22)] overflow-hidden">
                  <PhoneFeedScreen stage={feedStage} />
                </div>
                <span aria-hidden="true" className="pointer-events-none absolute -left-[3px] top-[24%] w-[2.5px] h-7 rounded-l bg-gradient-to-b from-[#4b5563] to-[#1f2937]" />
                <span aria-hidden="true" className="pointer-events-none absolute -left-[3px] top-[34%] w-[2.5px] h-7 rounded-l bg-gradient-to-b from-[#4b5563] to-[#1f2937]" />
                <span aria-hidden="true" className="pointer-events-none absolute -right-[3px] top-[29%] w-[2.5px] h-10 rounded-r bg-gradient-to-b from-[#4b5563] to-[#1f2937]" />
              </div>

              {/* Max 4 Animated Frosted-Glass Performance Metrics surrounding the center phone */}
              <FeedMetricsOverlay stage={feedStage} />
            </div>
          </div>
        </div>
      </section>

      {/* Desktop Sticky Hand Holding Smartphone (hidden on mobile & tablet per user request) */}
      <motion.div
        className="main-img hidden lg:flex"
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
          <div className="product__bg-video overflow-visible">
            {/* Realistic Smartphone Outer Hardware Outline + Side Buttons + Bezel Ring */}
            <div className="relative w-full h-full rounded-[2.6rem] border-[3px] border-[#0e1116] ring-[1.5px] ring-white/35 bg-[#0e1116] shadow-[0_0_0_1px_rgba(0,0,0,0.75),0_20px_42px_rgba(0,0,0,0.45),inset_0_0_0_1px_rgba(255,255,255,0.2)] overflow-hidden">
              <PhoneFeedScreen stage={feedStage} />
            </div>
            {/* Physical smartphone side volume / power edge keys */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-[3px] top-[24%] w-[2.5px] h-7 rounded-l bg-gradient-to-b from-[#4b5563] to-[#1f2937]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-[3px] top-[34%] w-[2.5px] h-7 rounded-l bg-gradient-to-b from-[#4b5563] to-[#1f2937]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-[3px] top-[29%] w-[2.5px] h-10 rounded-r bg-gradient-to-b from-[#4b5563] to-[#1f2937]"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
