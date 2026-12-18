import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCheck, ChevronLeft, ChevronRight, Phone, Video, X } from 'lucide-react';
import {
  CREATOR_COMMUNITY_STORIES,
  LOCAL_PARTNERS,
  ModalFlowType,
  MP_ASSETS,
} from '../data/metapicExactData';
import { MetapicLogo } from './MetapicLogo';
import { useLanguage } from '../i18n/LanguageContext';

interface CommunityMeetChatProps {
  onOpenModal: (flow: ModalFlowType) => void;
}

export function CommunityMeetChat({ onOpenModal }: CommunityMeetChatProps) {
  const { t } = useLanguage();
  const reviewsTrackRef = useRef<HTMLDivElement | null>(null);
  const [selectedStoryIdx, setSelectedStoryIdx] = useState<number | null>(null);

  const meetTrackRef = useRef<HTMLDivElement | null>(null);
  const [meetProgress, setMeetProgress] = useState(0.22);

  // Orbit refs for floating bubbles inside #chat
  const chatBubbleRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const els = chatBubbleRefs.current.filter(Boolean) as HTMLDivElement[];
    const states = els.map((_, i) => ({
      radius: 8 + i * 4,
      speed: (Math.PI * 2) / ((5 + i) * 1000),
      angle: i * 1.9,
    }));

    let rafId = 0;
    let lastTime = performance.now();
    const tick = (now: number) => {
      const dt = now - lastTime;
      lastTime = now;
      els.forEach((el, i) => {
        const st = states[i];
        if (!st) return;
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

  const scrollTrack = (el: HTMLDivElement | null, dir: 'prev' | 'next') => {
    if (!el) return;
    el.scrollBy({ left: dir === 'next' ? 360 : -360, behavior: 'smooth' });
  };

  const handleMeetScroll = () => {
    const el = meetTrackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    setMeetProgress(0.18 + (el.scrollLeft / maxScroll) * 0.82);
  };

  const activeStory =
    selectedStoryIdx !== null ? CREATOR_COMMUNITY_STORIES[selectedStoryIdx] : null;

  return (
    <>
      {/* SECTION 6: OUR CREATOR COMMUNITY (#reviews) */}
      <section id="reviews" className="reviews !h-auto">
        <div className="padding-global">
          <div className="w-layout-blockcontainer container-large w-container">
            <div className="reviews__padding !relative !h-auto !pt-20 !pb-16 md:!pt-24 md:!pb-20">
              <div className="reviews__wr">
                <div className="section-b-title is-center-mob">
                  <motion.h2
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6 }}
                    className="section-title-48 text-color-black"
                  >
                    {t.community.title}
                  </motion.h2>
                  <div className="mw-300">
                    <div className="p3-16-regular text-color-subtitle_whitebg">
                      {t.community.subtitle}
                    </div>
                  </div>
                </div>

                {/* Desktop & Mobile Horizontal Real SportIN Creator Photography Cards */}
                <div ref={reviewsTrackRef} className="reviews__cont">
                  {CREATOR_COMMUNITY_STORIES.map((story, idx) => (
                    <button
                      key={story.handle}
                      type="button"
                      onClick={() => setSelectedStoryIdx(idx)}
                      className="group r-item sl-r-0 !block relative overflow-hidden rounded-[1.5rem] bg-[#14171f] border-0 p-0 text-left cursor-pointer"
                    >
                      <div className="img-gif !w-full !h-full relative overflow-hidden">
                        <img
                          src={story.poster}
                          alt={`${story.name} (${story.handle}) — ${story.partner}`}
                          loading="lazy"
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />

                        {/* Top partner pill */}
                        <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-[10px] font-semibold uppercase tracking-wider text-white">
                            {story.partner}
                          </span>
                          <span className="w-7 h-7 rounded-full bg-white/90 text-[#18181b] flex items-center justify-center shadow-sm opacity-90 group-hover:scale-110 transition-transform">
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>

                      {/* Bottom scrim caption safely contained inside card bounds */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/95 via-black/65 to-transparent px-4 pt-14 pb-4 text-white">
                        <div className="text-base font-semibold leading-tight text-white truncate">
                          {story.name}
                        </div>
                        <div className="mt-1 text-xs text-white/85 font-medium truncate">
                          {story.handle}
                        </div>
                        <div className="mt-0.5 text-[11px] text-[#ffc5ec] font-semibold truncate">
                          {story.specialty}
                        </div>
                      </div>
                    </button>
                  ))}

                  {/* Final Card: Join Our Community */}
                  <div className="r-item is-last">
                    <button
                      type="button"
                      onClick={() => onOpenModal('signup-creator')}
                      className="r-item__wr w-inline-block bg-transparent border-0 cursor-pointer w-full h-full text-left"
                    >
                      <div className="btn with-circle-arrow">
                        <div className="btn__circle">
                          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path
                              d="M11.3346 5.99988H0.667969"
                              stroke="currentColor"
                              strokeWidth="1.33333"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="path-white"
                            />
                            <path
                              d="M6.89066 10.4444C6.89066 10.4444 11.3351 7.17115 11.3351 5.99995C11.3351 4.82876 6.89062 1.55554 6.89062 1.55554"
                              stroke="currentColor"
                              strokeWidth="1.33333"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="path-white"
                            />
                          </svg>
                        </div>
                        <div className="r-item__title">Join Our Community</div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Mobile & Tablet Carousel Arrows */}
                <div className="swiper-btns is-rew mt-6">
                  <button
                    type="button"
                    aria-label="Previous creator story"
                    onClick={() => scrollTrack(reviewsTrackRef.current, 'prev')}
                    className="swiper-btn-prev is-rew border-0 cursor-pointer"
                  >
                    <img src={MP_ASSETS.leftArrow} alt="Previous" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next creator story"
                    onClick={() => scrollTrack(reviewsTrackRef.current, 'next')}
                    className="swiper-btn-next is-rew border-0 cursor-pointer"
                  >
                    <img src={MP_ASSETS.rightArrow} alt="Next" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lightbox Spotlight Modal when clicking a Creator Story Card */}
        <AnimatePresence>
          {activeStory && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedStoryIdx(null)}
              className="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 16 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-md rounded-[1.75rem] bg-white overflow-hidden shadow-2xl border border-black/10"
              >
                <button
                  type="button"
                  aria-label="Close spotlight"
                  onClick={() => setSelectedStoryIdx(null)}
                  className="absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-black/60 text-white hover:bg-black flex items-center justify-center border-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="aspect-[4/4.3] w-full bg-[#11141a] overflow-hidden">
                  <img
                    src={activeStory.poster}
                    alt={activeStory.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#35445f]">
                    {activeStory.partner}
                  </div>
                  <h3 className="mt-1 text-2xl font-semibold text-[#1c1c1c]">
                    {activeStory.name}
                  </h3>
                  <p className="text-sm text-[#4d4d4d] mt-1">
                    {activeStory.handle} · {activeStory.specialty}
                  </p>
                  <div className="mt-5 flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedStoryIdx(null);
                        onOpenModal('book-demo');
                      }}
                      className="flex-1 py-2.5 px-4 rounded-full bg-[#35445f] hover:bg-[#272f3f] text-white text-xs sm:text-sm font-semibold border-0 cursor-pointer transition-colors"
                    >
                      Book with {activeStory.name.split(' ')[0]}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedStoryIdx(null);
                        onOpenModal('signup-creator');
                      }}
                      className="py-2.5 px-4 rounded-full bg-[#ffc5ec] hover:bg-[#eab0d7] text-[#1c1319] text-xs sm:text-sm font-semibold border-0 cursor-pointer transition-colors"
                    >
                      Join Roster
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* SECTION 7: MEET YOUR ROSTER & STUDIO AT SPORTIN SWEDEN (#meet) */}
      <section id="meet" className="meet !mt-0">
        <div className="padding-global">
          <div className="w-layout-blockcontainer container-large w-container">
            <div className="meet__padding">
              <div className="meet__wr">
                <div className="section-b-title is-meet">
                  <motion.h2
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6 }}
                    className="section-title-48 text-color-black"
                  >
                    {t.community.meetTitle}
                  </motion.h2>
                  <div className="mw-374">
                    <div className="p3-16-regular text-color-subtitle_whitebg">
                      {t.community.chatSubtitle}
                    </div>
                  </div>
                </div>

                {/* Uniform Horizontal Partner Cards Slider with Floating Side Arrows */}
                <div className="gallery-wr relative">
                  <button
                    type="button"
                    aria-label="Previous partner"
                    onClick={() => scrollTrack(meetTrackRef.current, 'prev')}
                    className="flex absolute left-1 sm:left-2 md:-left-5 top-[42%] -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#35445f]/95 hover:bg-[#1c2536] text-white border border-white/25 shadow-[0_10px_26px_rgba(20,25,40,0.28)] items-center justify-center cursor-pointer transition-transform hover:scale-105"
                  >
                    <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>

                  <button
                    type="button"
                    aria-label="Next partner"
                    onClick={() => scrollTrack(meetTrackRef.current, 'next')}
                    className="flex absolute right-1 sm:right-2 md:-right-5 top-[42%] -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#35445f]/95 hover:bg-[#1c2536] text-white border border-white/25 shadow-[0_10px_26px_rgba(20,25,40,0.28)] items-center justify-center cursor-pointer transition-transform hover:scale-105"
                  >
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>

                  <div className="swiper is-gallery w-dyn-list">
                    <div
                      ref={meetTrackRef}
                      onScroll={handleMeetScroll}
                      role="list"
                      className="swiper-wrapper is-gallery w-dyn-items"
                      style={{
                        display: 'flex',
                        flexWrap: 'nowrap',
                        overflowX: 'auto',
                        gap: '20px',
                        scrollbarWidth: 'none',
                      }}
                    >
                      {LOCAL_PARTNERS.map((partner) => (
                        <div
                          key={`${partner.city}-${partner.name}`}
                          role="listitem"
                          className="swiper-slide is-gallery w-dyn-item group !w-[252px] sm:!w-[276px] md:!w-[294px] !h-auto shrink-0"
                          style={{ flex: '0 0 auto' }}
                        >
                          <a
                            href={partner.instagram}
                            target="_blank"
                            rel="noreferrer"
                            className="relative w-inline-block block overflow-hidden rounded-[1.5rem] bg-[#14171f] !w-full !h-[348px] sm:!h-[378px] md:!h-[404px]"
                          >
                            <img
                              src={partner.image}
                              alt={`${partner.name} - ${partner.city}`}
                              className="!w-full !h-full !object-cover object-top transition-transform duration-700 group-hover:scale-105"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
                            />
                            <div className="meet__item">
                              <div className="meet__item-wr">
                                <div className="meet__item-label">
                                  <div className="meet__item-flag">
                                    <img
                                      src={partner.flag}
                                      alt={`${partner.city} flag`}
                                      className="rounded-full w-full h-full object-cover"
                                    />
                                  </div>
                                  <div className="meet__item-country">{partner.city}</div>
                                </div>
                                <div className="meet__item-name">{partner.name}</div>
                              </div>
                            </div>
                            <div className="inst-wrap">
                              <img
                                src={MP_ASSETS.meetWaveSvg}
                                alt="Instagram"
                                className="img-100"
                              />
                            </div>
                          </a>

                          <div className="mt-3.5 flex justify-start">
                            <button
                              type="button"
                              onClick={() => onOpenModal('contact')}
                              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d391bd] hover:bg-[#b2759d] text-white text-xs sm:text-[13px] font-semibold border-0 cursor-pointer transition-colors max-w-full"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                              <span className="truncate">{partner.cta}</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Exact Pink Scrollbar Track (#F1F3F6 + #FFC5EC drag) */}
                    <div className="swiper-scrollbar is-gallery mt-6 relative">
                      <div
                        className="swiper-scrollbar-drag h-full"
                        style={{ width: `${Math.min(100, meetProgress * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: EXACT 100VH PINK CHAT SECTION (#chat) — 100% SportIN Sweden */}
      <section id="chat" className="chat">
        <div className="padding-global">
          <div className="w-layout-blockcontainer container-large w-container">
            <div className="chat__padding">
              <div className="chat__wr">
                <div className="chat__top">
                  <div className="logo-link is-chat flex justify-center">
                    <MetapicLogo variant="dark" className="h-[34px] w-auto object-contain" />
                  </div>
                </div>

                <div className="chat__bottom">
                  <button
                    type="button"
                    onClick={() => onOpenModal('signup-creator')}
                    className="btn with-dot is-chat w-inline-block border-0 cursor-pointer"
                  >
                    <div>Get Started</div>
                  </button>
                </div>

                {/* Four Corner Floating Equestrian Photos + SportIN Sweden Speech Bubbles */}
                <div className="chat__b _1">
                  <div className="chat__b-label b-1">
                    <img src={MP_ASSETS.chatCorner1} alt="Corner stroke" />
                  </div>
                  <img
                    src={MP_ASSETS.chatPhoto1}
                    alt="SportIN Sweden show jumper in arena"
                    className="rounded-[1.15rem] object-cover w-full h-full"
                  />
                </div>

                <div className="chat__b _2">
                  <img
                    src={MP_ASSETS.chatPhoto2}
                    alt="Equestrian creator portrait with chestnut horse"
                    className="rounded-[1.15rem] object-cover w-full h-full"
                  />
                  <div
                    ref={(el) => {
                      chatBubbleRefs.current[0] = el;
                    }}
                    className="chat__b-label b-2 box"
                  >
                    <div className="w-[210px] sm:w-[235px] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 shadow-[0_14px_34px_rgba(32,12,24,0.14)] border border-black/5 text-left">
                      <p className="text-[11px] leading-[1.38] text-[#111827] m-0">
                        Perfect! Send your autumn brief &amp; Skurup studio will deliver your creator shortlist within 48h 🐴✨
                      </p>
                      <div className="mt-1 text-right text-[9px] text-[#64748b] tabular-nums">
                        17:22
                      </div>
                    </div>
                  </div>
                </div>

                <div className="chat__b _3">
                  <img
                    src={MP_ASSETS.chatPhoto3}
                    alt="Rider in Equestrian Stockholm outfit outdoors"
                    className="rounded-[1.15rem] object-cover w-full h-full"
                  />
                  <div
                    ref={(el) => {
                      chatBubbleRefs.current[1] = el;
                    }}
                    className="chat__b-label b-3 box"
                  >
                    <div className="w-[220px] sm:w-[245px] rounded-2xl rounded-br-sm bg-[#d9fdd3] px-3.5 py-2.5 shadow-[0_14px_34px_rgba(32,12,24,0.14)] border border-black/5 text-left">
                      <p className="text-[11px] leading-[1.38] text-[#111827] m-0">
                        Hi there! I&apos;d love to partner with Equestrian Stockholm &amp; Uhip through SportIN Sweden. Can we review rates?
                      </p>
                      <div className="mt-1 flex items-center justify-end gap-1 text-[9px] text-[#4b5563] tabular-nums">
                        <span>17:20</span>
                        <CheckCheck className="w-3 h-3 text-[#3897f0]" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="chat__b _4">
                  <div className="chat__b-label b-4 _1">
                    <img src={MP_ASSETS.chatCorner4} alt="Rounded pink corner" />
                  </div>
                  <div
                    ref={(el) => {
                      chatBubbleRefs.current[2] = el;
                    }}
                    className="chat__b-label b-4 _2 box"
                  >
                    <div className="w-[225px] sm:w-[250px] rounded-2xl rounded-tr-sm bg-white px-3.5 py-2.5 shadow-[0_14px_34px_rgba(32,12,24,0.14)] border border-black/5 text-left">
                      <p className="text-[11px] leading-[1.38] text-[#111827] m-0">
                        Thanks for yesterday&apos;s Skåne shoot! Loved wearing Ariat &amp; Hansbo Sport on set — so inspiring chatting with the SportIN team 💕
                      </p>
                      <div className="mt-1 text-right text-[9px] text-[#64748b] tabular-nums">
                        17:24
                      </div>
                    </div>
                  </div>
                  <img
                    src={MP_ASSETS.chatPhoto4}
                    alt="Dressage rider leading black horse inside riding hall"
                    className="frame rounded-[1.15rem] object-cover w-full h-full"
                  />
                </div>
              </div>

              {/* Center Live-Styled SportIN Sweden Chat Phone Mockup */}
              <div className="chat__img">
                <div className="w-full h-full flex items-end justify-center pt-3">
                  <div className="relative w-full h-full rounded-t-[2.7rem] bg-[#161920] p-[9px] pb-0 shadow-[0_28px_72px_rgba(24,10,19,0.34),inset_0_0_0_1px_rgba(255,255,255,0.22)]">
                    {/* Hardware side accent buttons */}
                    <div className="hidden sm:block absolute -left-[3px] top-24 w-[3px] h-9 rounded-l bg-[#2c313d]" />
                    <div className="hidden sm:block absolute -right-[3px] top-28 w-[3px] h-12 rounded-r bg-[#2c313d]" />

                    <div className="relative w-full h-full rounded-t-[2.2rem] bg-[#fbf1f7] overflow-hidden flex flex-col">
                      {/* iOS Status Bar & Dynamic Island */}
                      <div className="bg-white/95 backdrop-blur-md px-5 pt-2.5 pb-1.5 flex items-center justify-between text-[11px] font-semibold text-[#111827]">
                        <span>9:41</span>
                        <div className="w-[74px] h-[20px] rounded-full bg-black mx-auto" />
                        <div className="flex items-center gap-1.5 text-[10px]">
                          <span>5G</span>
                          <div className="w-[18px] h-[9px] border border-black rounded-[2.5px] p-[1px]">
                            <div className="w-full h-full bg-black rounded-[1px]" />
                          </div>
                        </div>
                      </div>

                      {/* WhatsApp Contact Header — SportIN Sweden */}
                      <div className="bg-white/95 border-b border-black/8 px-3.5 py-2.5 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="flex items-center text-[#111827]">
                            <ChevronLeft className="w-5 h-5" />
                            <span className="text-xs font-medium">9</span>
                          </div>
                          <div className="w-8 h-8 rounded-full bg-[#ffc5ec] border border-black/10 flex items-center justify-center shrink-0 text-[10px] font-bold tracking-tight text-[#1a1318]">
                            IN
                          </div>
                          <div className="min-w-0 leading-tight text-left">
                            <div className="text-[13px] font-semibold text-[#111827] truncate">
                              SportIN Sweden
                            </div>
                            <div className="text-[10px] text-[#6b7280] truncate">
                              tap here for contact info
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 text-[#111827] shrink-0">
                          <Video className="w-4 h-4" />
                          <Phone className="w-4 h-4" />
                        </div>
                      </div>

                      {/* Chat Messages Area */}
                      <div className="flex-1 px-3.5 py-4 flex flex-col gap-3 overflow-hidden bg-[radial-gradient(#e9c8dc_1px,transparent_1px)] [background-size:14px_14px]">
                        <div className="mx-auto px-2.5 py-0.5 rounded-full bg-white/85 border border-black/5 text-[10px] font-medium text-[#4b5563] shadow-xs">
                          Today
                        </div>

                        {/* Message 1: Outgoing */}
                        <div className="self-end max-w-[84%] rounded-2xl rounded-br-sm bg-[#d9fdd3] px-3.5 py-2.5 shadow-sm border border-black/5 text-left">
                          <p className="text-[12px] leading-[1.42] text-[#111827] m-0">
                            Hey Sofia! We want to connect our autumn outerwear drop with top Nordic riders via SportIN Sweden. Can we review your talent roster?
                          </p>
                          <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-[#4b5563] tabular-nums">
                            <span>17:22</span>
                            <CheckCheck className="w-3.5 h-3.5 text-[#3897f0]" />
                          </div>
                        </div>

                        {/* Message 2: Incoming */}
                        <div className="self-start max-w-[82%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 shadow-sm border border-black/5 text-left">
                          <p className="text-[12px] leading-[1.42] text-[#111827] m-0">
                            Hi! Yes — our Skurup studio has 4 vetted jumping &amp; dressage creators ready for you within 48 hours ✨
                          </p>
                          <div className="mt-1 text-right text-[10px] text-[#6b7280] tabular-nums">
                            17:23
                          </div>
                        </div>

                        {/* Message 3: Outgoing */}
                        <div className="self-end max-w-[78%] rounded-2xl rounded-br-sm bg-[#d9fdd3] px-3.5 py-2 shadow-sm border border-black/5 text-left">
                          <p className="text-[12px] leading-[1.42] text-[#111827] m-0">
                            Amazing — let&apos;s lock in the 9:16 UGC deliverables!
                          </p>
                          <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-[#4b5563] tabular-nums">
                            <span>17:24</span>
                            <CheckCheck className="w-3.5 h-3.5 text-[#3897f0]" />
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
    </>
  );
}
