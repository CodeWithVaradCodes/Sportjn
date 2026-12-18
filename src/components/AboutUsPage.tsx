import { MouseEvent as ReactMouseEvent, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Compass,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ModalFlowType, MP_ASSETS, SPORTIN_AGENCY } from '../data/metapicExactData';
import { useLanguage } from '../i18n/LanguageContext';
import { AppRoute } from './Footer';

interface AboutUsPageProps {
  onOpenModal: (flow: ModalFlowType) => void;
  onNavigate: (route: AppRoute) => void;
}

interface GlassCardProps {
  title: string;
  eyebrow: string;
  stat: string;
  description: string;
  accent?: 'pink' | 'blue' | 'mint';
  delay?: number;
}

function InteractiveGlassCard({
  title,
  eyebrow,
  stat,
  description,
  accent = 'pink',
  delay = 0,
}: GlassCardProps) {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const localX = useMotionValue(50);
  const localY = useMotionValue(50);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 220, damping: 24 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 220, damping: 24 });

  const spotBg = useMotionTemplate`radial-gradient(260px circle at ${localX}% ${localY}%, ${
    accent === 'pink'
      ? 'rgba(255, 197, 236, 0.28)'
      : accent === 'blue'
      ? 'rgba(179, 190, 235, 0.28)'
      : 'rgba(212, 255, 215, 0.24)'
  }, transparent 75%)`;

  const handleMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    localX.set(px);
    localY.set(py);
    tiltY.set(((px - 50) / 50) * 6);
    tiltX.set((-(py - 50) / 50) * 6);
  };

  const handleLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX: prefersReduced ? 0 : smoothTiltX,
        rotateY: prefersReduced ? 0 : smoothTiltY,
        transformPerspective: 900,
      }}
      className="group relative rounded-[1.75rem] backdrop-blur-2xl bg-white/[0.07] border border-white/20 p-6 md:p-8 shadow-[0_24px_64px_rgba(0,0,0,0.42),inset_0_1px_1px_rgba(255,255,255,0.3)] overflow-hidden transition-colors hover:border-white/35"
    >
      {/* Interactive cursor spotlight inside each glass card */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotBg }}
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      {/* Specular glass rim gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
      />

      <div className="relative z-10 flex flex-col justify-between h-full">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#ffc5ec]">
            {eyebrow}
          </div>
          <div className="mt-3 text-4xl md:text-[2.75rem] font-bold tracking-tight text-white tabular-nums leading-none">
            {stat}
          </div>
          <h3 className="mt-4 text-xl font-semibold text-white">{title}</h3>
          <p className="mt-2 text-sm text-[#cdd3df] leading-relaxed">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}

export function AboutUsPage({ onOpenModal, onNavigate }: AboutUsPageProps) {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [cursorVisible, setCursorVisible] = useState(false);

  // Page-wide interactive spring cursor glow
  const rawX = useMotionValue(-300);
  const rawY = useMotionValue(-300);
  const springX = useSpring(rawX, { stiffness: 160, damping: 24, mass: 0.45 });
  const springY = useSpring(rawY, { stiffness: 160, damping: 24, mass: 0.45 });

  const stageSpotlight = useMotionTemplate`radial-gradient(520px circle at ${springX}px ${springY}px, rgba(255, 197, 236, 0.16), rgba(179, 190, 235, 0.08) 45%, transparent 78%)`;

  const handleStageMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    rawX.set(e.clientX - rect.left);
    rawY.set(e.clientY - rect.top);
    if (!cursorVisible) setCursorVisible(true);
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleStageMouseMove}
      onMouseLeave={() => setCursorVisible(false)}
      className="relative min-h-screen bg-[#0b0d14] text-white overflow-hidden"
    >
      {/* Dynamic Cursor-Following Glass Light Aura */}
      <motion.div
        aria-hidden="true"
        style={{ background: stageSpotlight }}
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
      />

      {/* Floating Ambient Gradient Orbs for Real Refraction Behind Glass Panels */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { x: [0, 36, -24, 0], y: [0, -28, 22, 0] }
        }
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-28 -left-24 w-[36rem] h-[36rem] rounded-full bg-[#ffc5ec]/18 blur-[120px]"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { x: [0, -30, 25, 0], y: [0, 26, -18, 0] }
        }
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-[22%] -right-24 w-[34rem] h-[34rem] rounded-full bg-[#b3beeb]/18 blur-[120px]"
      />

      {/* Custom Magnetic Frosted Cursor Reticle (desktop pointer) */}
      {!prefersReduced && cursorVisible && (
        <motion.div
          aria-hidden="true"
          style={{
            x: springX,
            y: springY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          className="hidden lg:flex pointer-events-none absolute top-0 left-0 z-30 w-10 h-10 rounded-full border border-[#ffc5ec]/55 bg-white/10 backdrop-blur-md shadow-[0_0_24px_rgba(255,197,236,0.3)] items-center justify-center"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#ffc5ec]" />
        </motion.div>
      )}

      {/* HERO + FOUNDER GLASS SHOWCASE */}
      <section className="relative z-10 pt-28 pb-16 md:pt-36 md:pb-24 px-[5%]">
        <div className="w-layout-blockcontainer container-large w-container">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-white/75 hover:text-[#ffc5ec] bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-4 py-2 mb-8 cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.aboutPage.backHome}</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Typography Column */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-center"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ffc5ec] mb-3">
                {t.aboutPage.eyebrow}
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-tight leading-[1.07] text-white max-w-2xl">
                {t.aboutPage.headline}
              </h1>
              <p className="mt-5 text-base md:text-lg text-[#cbd2e0] leading-relaxed max-w-2xl">
                {t.aboutPage.lead}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenModal('book-demo')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#ffc5ec] hover:bg-[#eab0d7] text-[#1c1319] text-sm font-semibold border-0 cursor-pointer transition-colors"
                >
                  <span>{t.ctaBanner.btnMeeting}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/for-brands')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-sm font-semibold border border-white/25 cursor-pointer transition-colors"
                >
                  <span>{t.aboutPage.btnBrandDoor}</span>
                </button>
              </div>
            </motion.div>

            {/* Right Glassmorphic Founder Spotlight Card */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.72, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative h-full rounded-[2rem] backdrop-blur-2xl bg-gradient-to-br from-white/[0.13] via-white/[0.06] to-[#ffc5ec]/[0.08] border border-white/25 p-7 md:p-8 shadow-[0_28px_80px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.4)] flex flex-col justify-between">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent"
                />

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#ffc5ec]">
                      {t.aboutPage.studioLabel}
                    </span>
                    <Sparkles className="w-4 h-4 text-[#ffc5ec]" aria-hidden="true" />
                  </div>

                  <div className="mt-5 flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden border border-white/30 bg-white/10 shrink-0">
                      <img
                        src="/sportin/founder-sofia.jpg"
                        alt={SPORTIN_AGENCY.founder}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-white">
                        {SPORTIN_AGENCY.founder}
                      </h2>
                      <p className="text-xs text-[#cbd2e0] mt-0.5">
                        {t.aboutPage.founderRole}
                      </p>
                    </div>
                  </div>

                  <p className="mt-6 text-sm md:text-[15px] text-white/90 leading-relaxed italic">
                    {t.aboutPage.founderQuote}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/15 grid grid-cols-2 gap-3 text-xs text-[#cbd2e0]">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#ffc5ec] shrink-0 mt-0.5" />
                    <span>{SPORTIN_AGENCY.address}</span>
                  </div>
                  <div className="space-y-1">
                    <a
                      href={`mailto:${SPORTIN_AGENCY.email}`}
                      className="flex items-center gap-1.5 text-white hover:text-[#ffc5ec] no-underline"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#ffc5ec] shrink-0" />
                      <span className="truncate">{SPORTIN_AGENCY.email}</span>
                    </a>
                    <a
                      href={`tel:${SPORTIN_AGENCY.phoneHref}`}
                      className="flex items-center gap-1.5 text-white hover:text-[#ffc5ec] no-underline"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#ffc5ec] shrink-0" />
                      <span>{SPORTIN_AGENCY.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE 3D TILT GLASSMORPHISM METRICS BENTO */}
      <section className="relative z-10 py-10 md:py-16 px-[5%]">
        <div className="w-layout-blockcontainer container-large w-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            <InteractiveGlassCard
              eyebrow="Established"
              stat={`${SPORTIN_AGENCY.foundedYear}`}
              title="Skurup, Skåne HQ"
              description="Built inside southern Sweden's thriving equine hub with dedicated Nordic & European reach."
              accent="pink"
              delay={0}
            />
            <InteractiveGlassCard
              eyebrow="Contracted Roster"
              stat={SPORTIN_AGENCY.metrics.representedCreators}
              title="Riders, UGC & Models"
              description="Show jumpers, dressage riders, Icelandic horse specialists & endurance athletes."
              accent="blue"
              delay={0.07}
            />
            <InteractiveGlassCard
              eyebrow="Verified Engagement"
              stat={SPORTIN_AGENCY.metrics.avgEngagement}
              title="Campaign Performance"
              description="Up to 6.1% campaign ER and 3.9x tracked ROAS on seasonal launches."
              accent="mint"
              delay={0.14}
            />
            <InteractiveGlassCard
              eyebrow="Creator Growth"
              stat={SPORTIN_AGENCY.metrics.contractValueGrowth}
              title="Year-1 Value Lift"
              description="Proactive outbound pitching and fee protection across 180+ delivered assets."
              accent="pink"
              delay={0.21}
            />
          </div>
        </div>
      </section>

      {/* THREE GLASS PILLARS */}
      <section className="relative z-10 py-14 md:py-20 px-[5%]">
        <div className="w-layout-blockcontainer container-large w-container">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-white mb-8 md:mb-10">
            {t.aboutPage.pillarsHeading}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Compass,
                title: 'Horsemanship First',
                text: '100% of our models and creators know stable safety and competition preparation — keeping horses relaxed on every shoot.',
              },
              {
                icon: Award,
                title: 'Conversion-Built Creative',
                text: 'We film multi-hook 9:16 Reels and authentic outdoor lookbooks designed to lower Meta & TikTok acquisition cost by up to 34%.',
              },
              {
                icon: ShieldCheck,
                title: 'ICC & Equine Welfare Compliance',
                text: 'Swedish Marketing Act disclosure, clear licensing terms, and strict animal welfare standards included on every single brief.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="rounded-[1.5rem] backdrop-blur-xl bg-white/[0.06] border border-white/15 p-6 md:p-7 hover:bg-white/[0.1] hover:border-white/30 transition-all"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#ffc5ec]/15 border border-[#ffc5ec]/30 flex items-center justify-center text-[#ffc5ec] mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#cbd2e0] leading-relaxed">{item.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOTTOM GLASS PORTAL CTA */}
      <section className="relative z-10 pb-20 md:pb-28 px-[5%]">
        <div className="w-layout-blockcontainer container-large w-container">
          <div className="rounded-[2rem] backdrop-blur-2xl bg-gradient-to-r from-[#ffc5ec]/18 via-white/[0.08] to-[#b3beeb]/18 border border-white/25 p-8 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="text-2xl md:text-3xl font-semibold text-white">
                {t.aboutPage.ctaHeading}
              </h2>
              <p className="mt-2 text-sm text-[#cbd2e0]">{t.aboutPage.ctaSub}</p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/for-creators')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#ffc5ec] text-[#1c1319] text-sm font-semibold border-0 cursor-pointer hover:opacity-95 transition-opacity"
              >
                <span>{t.aboutPage.btnCreatorDoor}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/for-brands')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#35445f] text-white text-sm font-semibold border border-white/25 cursor-pointer hover:bg-[#465778] transition-colors"
              >
                <span>{t.aboutPage.btnBrandDoor}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
