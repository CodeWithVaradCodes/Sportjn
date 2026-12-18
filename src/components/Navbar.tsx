import { useEffect, useRef, useState } from 'react';
import { ModalFlowType } from '../data/metapicExactData';
import { LANGUAGE_OPTIONS, useLanguage } from '../i18n/LanguageContext';
import { AppRoute } from './Footer';
import { MetapicLogo } from './MetapicLogo';

interface NavbarProps {
  currentRoute: AppRoute;
  onOpenModal: (flow: ModalFlowType) => void;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

export function Navbar({ currentRoute, onOpenModal, onNavigate }: NavbarProps) {
  const { lang, setLang, t } = useLanguage();
  const [langOpen, setLangOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [appBannerDismissed, setAppBannerDismissed] = useState(() => {
    try {
      return localStorage.getItem('metapicAppBannerDismissed') === '1';
    } catch {
      return false;
    }
  });
  const [navHidden, setNavHidden] = useState(false);
  const lastScrollY = useRef(0);
  const langDropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 140 && y > lastScrollY.current + 6 && !mobileMenuOpen) {
        setNavHidden(true);
      } else if (y < lastScrollY.current - 4 || y <= 80) {
        setNavHidden(false);
      }
      lastScrollY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!langOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(e.target as Node)
      ) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [langOpen]);

  const dismissBanner = () => {
    setAppBannerDismissed(true);
    try {
      localStorage.setItem('metapicAppBannerDismissed', '1');
    } catch {
      // ignore
    }
  };

  const handleLinkNav = (route: AppRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(route, sectionId);
  };

  return (
    <>
      {/* Mobile SportIN Sweden Studio Notice Bar */}
      {!appBannerDismissed && (
        <div
          id="mp-app-bar"
          className="md:hidden fixed top-0 left-0 right-0 z-[99999] flex items-center gap-[10px] px-3 h-[44px] bg-black text-white text-[13px] leading-[1.2] border-b border-white/10"
        >
          <span className="flex-1 min-w-0 whitespace-nowrap overflow-hidden text-ellipsis">
            {t.nav.mobileBar}
          </span>
          <button
            type="button"
            onClick={() => onOpenModal('book-demo')}
            className="flex-none inline-block px-3.5 py-1 rounded-full border-[1.5px] border-white bg-transparent text-white text-[12px] font-semibold cursor-pointer whitespace-nowrap"
          >
            {t.nav.mobileBarBtn}
          </button>
          <button
            type="button"
            onClick={dismissBanner}
            aria-label="Dismiss"
            className="flex-none bg-transparent border-0 text-white text-base px-1.5 py-1 cursor-pointer leading-none"
          >
            ✕
          </button>
        </div>
      )}

      {/* Main Navigation */}
      <div
        className="navigation"
        style={{
          transform: navHidden ? 'translateY(-110%)' : 'translateY(0)',
          transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.5s',
          top: !appBannerDismissed ? undefined : '0px',
          backgroundColor: currentRoute !== '/' ? 'rgba(11, 13, 20, 0.86)' : undefined,
          backdropFilter: currentRoute !== '/' ? 'blur(14px)' : undefined,
        }}
      >
        <div role="banner" data-collapse="medium" className="nav w-nav">
          <div className="container-large w-container">
            <div className="nav__wrapper">
              {/* Brand Logo */}
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkNav('/', 'hero');
                }}
                aria-current={currentRoute === '/' ? 'page' : undefined}
                className="nav__logo w-nav-brand w--current"
              >
                <div className="logo w-embed flex items-center">
                  <MetapicLogo variant="light" className="h-[26px] w-auto object-contain" />
                </div>
              </a>

              {/* Navigation Menu */}
              <nav
                role="navigation"
                className={`nav__menu-list w-nav-menu ${mobileMenuOpen ? 'is-open' : ''}`}
              >
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkNav('/', 'hero');
                  }}
                  aria-current={currentRoute === '/' ? 'page' : undefined}
                  className="nav__logo is-menu w-nav-brand w--current"
                >
                  <MetapicLogo variant="dark" className="h-[28px] w-auto object-contain" />
                </a>

                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkNav('/', 'hero');
                  }}
                  className={`nav__link w-nav-link whitespace-nowrap ${
                    currentRoute === '/' ? 'pink w--current' : ''
                  }`}
                >
                  {t.nav.home}
                </a>

                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkNav('/about');
                  }}
                  className={`nav__link w-nav-link whitespace-nowrap ${
                    currentRoute === '/about' ? 'pink w--current' : ''
                  }`}
                >
                  {t.nav.about}
                </a>

                {/* Mobile Single CTA Control */}
                <div className="nav__menu-btn-sd">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenModal('book-demo');
                    }}
                    className="col-span-2 bg-[#46546d] hover:bg-[#35445f] text-white rounded-full px-6 py-3 text-sm font-semibold border-0 cursor-pointer transition-colors"
                  >
                    {t.nav.bookMeeting}
                  </button>
                </div>
              </nav>

              {/* Language Switcher + Book a meeting + Mobile Burger */}
              <div className="nav__manage flex items-center gap-3">
                <div
                  ref={langDropdownRef}
                  className="drd-lang w-dropdown relative mr-12 min-[992px]:mr-0"
                >
                  <button
                    type="button"
                    aria-expanded={langOpen}
                    onClick={() => setLangOpen((p) => !p)}
                    className={`drd-lang__toggle w-dropdown-toggle bg-transparent cursor-pointer flex items-center gap-1.5 ${
                      langOpen ? '!text-[#e6a6d0] !border-transparent' : ''
                    }`}
                  >
                    <div className="drd-lang__img">
                      <div className="planet-lang w-embed">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <circle cx="8" cy="8" r="6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M5.33177 2H5.99844C4.69844 5.89333 4.69844 10.1067 5.99844 14H5.33177" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M10 2C11.3 5.89333 11.3 10.1067 10 14" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M2 10.6667V10C5.89333 11.3 10.1067 11.3 14 10V10.6667" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M2 5.9999C5.89333 4.6999 10.1067 4.6999 14 5.9999" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    </div>
                    <div className="drd-lang__text">{lang}</div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="11"
                      height="11"
                      viewBox="0 0 12 12"
                      fill="none"
                      className={`transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`}
                    >
                      <path
                        d="M3 4.5L6 7.5L9 4.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  {langOpen && (
                    <nav className="drd-lang__list w-dropdown-list w--open">
                      <div className="text-[13px] font-semibold text-[#1c2434]">
                        {t.nav.chooseLang}
                      </div>
                      <div className="w-locales-list">
                        <div role="list" className="locales-list w-locales-items">
                          {LANGUAGE_OPTIONS.map((opt) => {
                            const isCurrent = lang === opt.code;
                            return (
                              <div key={opt.code} role="listitem" className="locale w-locales-item">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setLang(opt.code);
                                    setLangOpen(false);
                                  }}
                                  className={`locale-link bg-transparent border-0 text-left cursor-pointer w-full ${
                                    isCurrent ? 'w--current font-semibold text-[#1c2434]' : 'text-[#444b5a]'
                                  }`}
                                >
                                  {opt.label}
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </nav>
                  )}
                </div>

                {/* Desktop Single Book a meeting CTA */}
                <div className="nav__manage-group mobhide hidden min-[992px]:flex items-center">
                  <button
                    type="button"
                    onClick={() => onOpenModal('book-demo')}
                    className="bg-[#46546d] hover:bg-[#35445f] text-white rounded-full px-5 py-2.5 text-[14px] font-semibold leading-none border-0 cursor-pointer transition-colors whitespace-nowrap"
                  >
                    {t.nav.bookMeeting}
                  </button>
                </div>
              </div>

              {/* Mobile hamburger toggle */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((p) => !p)}
                aria-label="Toggle navigation menu"
                className={`nav__menu-btn w-nav-button border-0 cursor-pointer ${mobileMenuOpen ? 'w--open' : ''}`}
              >
                <div className="menu-btn__wr">
                  <div className="menu-btn">
                    <div className="menu__btn-line _1" />
                    <div className="menu__btn-line _2" />
                    <div className="menu__btn-line _3" />
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
