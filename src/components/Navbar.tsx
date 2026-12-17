import { useEffect, useRef, useState } from 'react';
import { ModalFlowType, MP_ASSETS } from '../data/metapicExactData';
import { MetapicLogo } from './MetapicLogo';

interface NavbarProps {
  onOpenModal: (flow: ModalFlowType) => void;
}

const LANGUAGES = [
  'English',
  'German',
  'Spanish',
  'Polish',
  'Swedish',
  'Italian',
  'French',
  'Dutch',
];

export function Navbar({ onOpenModal }: NavbarProps) {
  const [loginOpen, setLoginOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('En');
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

  // Exact navscrollhide-1.0.0 behavior: hide on scroll down after hero, reveal on scroll up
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

  const dismissBanner = () => {
    setAppBannerDismissed(true);
    try {
      localStorage.setItem('metapicAppBannerDismissed', '1');
    } catch {
      // ignore
    }
  };

  return (
    <>
      {/* Mobile SportIN Sweden App Announcement Bar */}
      {!appBannerDismissed && (
        <div
          id="mp-app-bar"
          className="md:hidden fixed top-0 left-0 right-0 z-[99999] flex items-center gap-[10px] px-3 h-[44px] bg-black text-white text-[13px] leading-[1.2] border-b border-white/10"
        >
          <span className="flex-1 min-w-0 whitespace-nowrap overflow-hidden text-ellipsis">
            The SportIN Sweden App is here
          </span>
          <a
            href="#footer"
            className="flex-none inline-block px-4 py-1.5 rounded-full border-[1.5px] border-white text-white text-[13px] font-semibold no-underline"
          >
            Get the app
          </a>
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
        }}
      >
        <div role="banner" data-collapse="medium" className="nav w-nav">
          <div className="container-large w-container">
            <div className="nav__wrapper">
              {/* Brand Logo */}
              <a
                href="#hero"
                aria-current="page"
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
                  href="#hero"
                  aria-current="page"
                  className="nav__logo is-menu w-nav-brand w--current"
                >
                  <MetapicLogo variant="dark" className="h-[28px] w-auto object-contain" />
                </a>

                <a
                  href="#hero"
                  onClick={() => setMobileMenuOpen(false)}
                  className="nav__link pink w-nav-link w--current"
                >
                  Home
                </a>

                <a
                  href="#about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="nav__link w-nav-link"
                >
                  About
                </a>

                {/* Right Controls: Log in + Sign up */}
                <div className="nav__menu-btn-sd">
                  <div
                    className="dropdown w-dropdown"
                    onMouseEnter={() => setLoginOpen(true)}
                    onMouseLeave={() => setLoginOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setLoginOpen((p) => !p)}
                      className="dropdown-toggle w-dropdown-toggle bg-transparent border-0 cursor-pointer"
                    >
                      <div className="nav__btn _1">
                        <div>Log in</div>
                      </div>
                    </button>

                    {loginOpen && (
                      <nav
                        className="log-in-menu w-dropdown-list w--open"
                        style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setLoginOpen(false);
                            setMobileMenuOpen(false);
                            onOpenModal('login-creator');
                          }}
                          className="btn pink-with-icon w-inline-block border-0 cursor-pointer"
                        >
                          <div className="btn__icon">
                            <img src={MP_ASSETS.loginCameraIcon} alt="" className="img-100" />
                          </div>
                          <div>Log in as a Creator</div>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setLoginOpen(false);
                            setMobileMenuOpen(false);
                            onOpenModal('login-brand');
                          }}
                          className="btn gray-with-icon w-inline-block border-0 cursor-pointer"
                        >
                          <div className="btn__icon">
                            <img src={MP_ASSETS.loginBriefcaseIcon} alt="" className="image-8 img-100" />
                          </div>
                          <div>Log in as Brand</div>
                        </button>
                      </nav>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenModal('signup-creator');
                    }}
                    className="nav__btn _2 w-inline-block border-0 cursor-pointer"
                  >
                    <div>Sign up</div>
                  </button>
                </div>
              </nav>

              {/* Language Switcher + Mobile Burger */}
              <div className="nav__manage">
                <div
                  className="drd-lang-wh w-dropdown"
                  onMouseEnter={() => setLangOpen(true)}
                  onMouseLeave={() => setLangOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setLangOpen((p) => !p)}
                    className="drd-lang_toggle w-dropdown-toggle bg-transparent border-0 cursor-pointer flex items-center"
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
                    <div className="drd-lang__text">{selectedLang}</div>
                  </button>

                  {langOpen && (
                    <nav className="drd-lang__list w-dropdown-list w--open" style={{ display: 'block' }}>
                      <div>Choose your language</div>
                      <div className="w-locales-list">
                        <div role="list" className="locales-list w-locales-items">
                          {LANGUAGES.map((lang) => (
                            <div key={lang} role="listitem" className="locale w-locales-item">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedLang(lang.slice(0, 2));
                                  setLangOpen(false);
                                }}
                                className={`locale-link bg-transparent border-0 text-left cursor-pointer w-full ${
                                  selectedLang === lang.slice(0, 2) ? 'w--current' : ''
                                }`}
                              >
                                {lang}
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </nav>
                  )}
                </div>

                {/* Desktop Log in & Sign up Group */}
                <div className="nav__manage-group mobhide">
                  <div
                    className="w-dropdown"
                    onMouseEnter={() => setLoginOpen(true)}
                    onMouseLeave={() => setLoginOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setLoginOpen((p) => !p)}
                      className="nav__btn is-left w-dropdown-toggle bg-transparent border-0 cursor-pointer"
                    >
                      <div className="nav__btn _1">
                        <div>Log in</div>
                      </div>
                    </button>

                    {loginOpen && (
                      <nav
                        className="log-in-menu w-dropdown-list w--open"
                        style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setLoginOpen(false);
                            onOpenModal('login-creator');
                          }}
                          className="btn pink-with-icon w-inline-block border-0 cursor-pointer"
                        >
                          <div className="btn__icon">
                            <img src={MP_ASSETS.loginBriefcaseIcon} alt="" className="img-100" />
                          </div>
                          <div>Log in as a Creator</div>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setLoginOpen(false);
                            onOpenModal('login-brand');
                          }}
                          className="btn gray-with-icon w-inline-block border-0 cursor-pointer"
                        >
                          <div className="btn__icon">
                            <img src={MP_ASSETS.loginCameraIcon} alt="" className="image-8 img-100" />
                          </div>
                          <div>Log in as Brand</div>
                        </button>
                      </nav>
                    )}
                  </div>

                  <div className="w-dropdown">
                    <div className="nav__btn is-right w-dropdown-toggle">
                      <button
                        type="button"
                        onClick={() => onOpenModal('signup-creator')}
                        className="nav__btn _2 w-inline-block border-0 cursor-pointer"
                      >
                        <div>Sign up</div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile hamburger toggle (exact Metapic .nav__menu-btn) */}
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
