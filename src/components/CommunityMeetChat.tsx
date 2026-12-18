import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CREATOR_COMMUNITY_STORIES,
  LOCAL_PARTNERS,
  ModalFlowType,
  MP_ASSETS,
} from '../data/metapicExactData';
import { MetapicLogo } from './MetapicLogo';

interface CommunityMeetChatProps {
  onOpenModal: (flow: ModalFlowType) => void;
}

export function CommunityMeetChat({ onOpenModal }: CommunityMeetChatProps) {
  const reviewsTrackRef = useRef<HTMLDivElement | null>(null);
  const desktopVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [pausedMap, setPausedMap] = useState<Record<string, boolean>>({});

  const meetTrackRef = useRef<HTMLDivElement | null>(null);
  const [meetProgress, setMeetProgress] = useState(0.22);

  // Orbit refs for floating bubbles inside #chat
  const chatBubbleRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const els = chatBubbleRefs.current.filter(Boolean) as HTMLDivElement[];
    const states = els.map((_, i) => ({
      radius: 10 + i * 5,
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

  const toggleVideoPlay = (handle: string, idx: number) => {
    const vid = desktopVideoRefs.current[idx];
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setPausedMap((m) => ({ ...m, [handle]: false }));
    } else {
      vid.pause();
      setPausedMap((m) => ({ ...m, [handle]: true }));
    }
  };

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
                    Our Creator Community
                  </motion.h2>
                  <div className="mw-300">
                    <div className="p3-16-regular text-color-subtitle_whitebg">
                      Real stories from the Nordic riders, creators, and equestrian models represented by SportIN Sweden
                    </div>
                  </div>
                </div>

                {/* Desktop & Mobile Horizontal Video Story Strip */}
                <div ref={reviewsTrackRef} className="reviews__cont">
                  {CREATOR_COMMUNITY_STORIES.map((story, idx) => {
                    const isPaused = !!pausedMap[story.handle];
                    return (
                      <div
                        key={story.handle}
                        className="r-item sl-r-0"
                        onMouseEnter={() => {
                          const vid = desktopVideoRefs.current[idx];
                          if (vid && window.innerWidth >= 992) {
                            vid.play().catch(() => {});
                          }
                        }}
                        onMouseLeave={() => {
                          const vid = desktopVideoRefs.current[idx];
                          if (vid && window.innerWidth >= 992) {
                            vid.pause();
                            vid.currentTime = 0;
                          }
                        }}
                      >
                        <div className="img-gif w-background-video w-background-video-atom">
                          <video
                            ref={(el) => {
                              desktopVideoRefs.current[idx] = el;
                            }}
                            loop
                            muted
                            playsInline
                            poster={story.poster}
                            style={{
                              backgroundImage: `url("${story.poster}")`,
                              objectFit: 'cover',
                              width: '100%',
                              height: '100%',
                            }}
                          >
                            <source src={story.videoMp4} type="video/mp4" />
                          </video>

                          <div>
                            <button
                              type="button"
                              aria-label={isPaused ? `Play ${story.handle}` : `Pause ${story.handle}`}
                              onClick={() => toggleVideoPlay(story.handle, idx)}
                              className="w-backgroundvideo-backgroundvideoplaypausebutton play-btn w-background-video--control bg-transparent border-0 cursor-pointer"
                            >
                              <span className="pause-state">
                                <img
                                  src={MP_ASSETS.playBtnContainer}
                                  alt="Play"
                                  className="reviews_play"
                                />
                              </span>
                            </button>
                          </div>
                        </div>

                        <div className="flex flex-col gap-0.5 mt-1">
                          <div className="reviews_name !mt-0 font-semibold text-black">{story.name}</div>
                          <div className="text-xs text-[#4d4d4d] font-medium">{story.handle} · {story.partner}</div>
                          <div className="text-[11px] text-[#35445f] font-semibold">{story.specialty}</div>
                        </div>
                      </div>
                    );
                  })}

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
                    Meet Our Skurup Studio &amp; Nordic Roster
                  </motion.h2>
                  <div className="mw-374">
                    <div className="p3-16-regular text-color-subtitle_whitebg">
                      Led from Skurup in southern Sweden by founder Sofia Wugk Tofält — connecting 45+ riders, UGC specialists, and models across the Nordics
                    </div>
                  </div>
                </div>

                {/* Horizontal Partner Cards Slider */}
                <div className="gallery-wr">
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
                          className="swiper-slide is-gallery w-dyn-item group"
                          style={{ flex: '0 0 auto' }}
                        >
                          <a
                            href={partner.instagram}
                            target="_blank"
                            rel="noreferrer"
                            className="relative w-inline-block block overflow-hidden rounded-[1.5rem]"
                          >
                            <img
                              src={partner.image}
                              alt={`${partner.name} - ${partner.city}`}
                              className="img-100--cover"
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

                          <div className="item-btn-cursor">
                            <button
                              type="button"
                              onClick={() => onOpenModal('contact')}
                              className="btn cursor-partner w-inline-block border-0 cursor-pointer"
                            >
                              <div className="btn-text-nowrap">{partner.cta}</div>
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

                    <div className="swiper-btns is-gallery">
                      <button
                        type="button"
                        aria-label="Previous partner"
                        onClick={() => scrollTrack(meetTrackRef.current, 'prev')}
                        className="swiper-btn-prev is-gallery border-0 cursor-pointer"
                      >
                        <img src={MP_ASSETS.leftArrow} alt="Previous" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next partner"
                        onClick={() => scrollTrack(meetTrackRef.current, 'next')}
                        className="swiper-btn-next is-gallery border-0 cursor-pointer"
                      >
                        <img src={MP_ASSETS.rightArrow} alt="Next" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: EXACT 100VH PINK CHAT SECTION (#chat) */}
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

                {/* Four Corner Floating Photo + Bubble Groups */}
                <div className="chat__b _1">
                  <div className="chat__b-label b-1">
                    <img
                      src={MP_ASSETS.chatCorner1}
                      alt="Corner stroke"
                    />
                  </div>
                  <img
                    src={MP_ASSETS.chatPhoto1}
                    alt="Creator sitting outdoors"
                  />
                </div>

                <div className="chat__b _2">
                  <img
                    src={MP_ASSETS.chatPhoto2}
                    alt="Smiling creator pair"
                  />
                  <div
                    ref={(el) => {
                      chatBubbleRefs.current[0] = el;
                    }}
                    className="chat__b-label b-2 box"
                  >
                    <img src={MP_ASSETS.chatBubble2} alt="Bubble" />
                  </div>
                </div>

                <div className="chat__b _3">
                  <img
                    src={MP_ASSETS.chatPhoto3}
                    alt="Two creators smiling outdoors"
                  />
                  <div
                    ref={(el) => {
                      chatBubbleRefs.current[1] = el;
                    }}
                    className="chat__b-label b-3 box"
                  >
                    <img src={MP_ASSETS.chatBubble3} alt="Bubble" />
                  </div>
                </div>

                <div className="chat__b _4">
                  <div className="chat__b-label b-4 _1">
                    <img
                      src={MP_ASSETS.chatCorner4}
                      alt="Rounded pink corner"
                    />
                  </div>
                  <div
                    ref={(el) => {
                      chatBubbleRefs.current[2] = el;
                    }}
                    className="chat__b-label b-4 _2 box"
                  >
                    <img src={MP_ASSETS.chatBubble4} alt="Bubble" />
                  </div>
                  <img
                    src={MP_ASSETS.chatPhoto4}
                    alt="White sneakers close-up"
                    className="frame"
                  />
                </div>
              </div>

              {/* Center Looping Chat Video */}
              <div className="chat__img">
                <div className="chat__bg-video w-background-video w-background-video-atom">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster={MP_ASSETS.chatVideoPoster}
                    style={{
                      backgroundImage: `url("${MP_ASSETS.chatVideoPoster}")`,
                      objectFit: 'cover',
                      width: '100%',
                      height: '100%',
                    }}
                  >
                    <source src={MP_ASSETS.chatVideoMp4} type="video/mp4" />
                  </video>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
