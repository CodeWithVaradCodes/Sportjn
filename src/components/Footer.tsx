import { useState } from 'react';
import {
  ModalFlowType,
  OFFICE_LOCATIONS_COL1,
  OFFICE_LOCATIONS_COL2,
  SPORTIN_AGENCY,
} from '../data/metapicExactData';
import { useLanguage } from '../i18n/LanguageContext';
import { MetapicLogo } from './MetapicLogo';
import { PortalRoute } from './TwoDoorsPortal';

export type AppRoute = PortalRoute | '/about' | '/404';

interface FooterProps {
  onOpenModal: (flow: ModalFlowType) => void;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

export function Footer({ onOpenModal, onNavigate }: FooterProps) {
  const { t } = useLanguage();
  const [openItem, setOpenItem] = useState<string | null>('Headquarters');

  const renderLocationItem = (office: { city: string; address: string }) => {
    const isOpen = openItem === office.city;
    return (
      <div key={office.city} className="w-layout-vflex footer_loc">
        <button
          type="button"
          onClick={() => setOpenItem(isOpen ? null : office.city)}
          className="w-layout-hflex footer_loc-cont bg-transparent border-0 text-left cursor-pointer"
        >
          <div className="l-drd__icon">
            <div className="w-embed">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="16" viewBox="0 0 14 16" fill="none">
                <path
                  d="M7 1.33301C4.05448 1.33301 1.66667 3.72082 1.66667 6.66634C1.66667 10.6663 7 14.6663 7 14.6663C7 14.6663 12.3333 10.6663 12.3333 6.66634C12.3333 3.72082 9.94552 1.33301 7 1.33301Z"
                  stroke="white"
                />
                <circle cx="7" cy="6.6665" r="1.66667" stroke="white" />
              </svg>
            </div>
          </div>
          <div>{office.city}</div>
        </button>
        {isOpen && (
          <div className="l-drd__location whitespace-pre-line">{office.address}</div>
        )}
      </div>
    );
  };

  const navItems: {
    label: string;
    route?: AppRoute;
    sectionId?: string;
    flow?: ModalFlowType;
  }[] = [
    { label: t.footer.links.home, route: '/' },
    { label: t.footer.links.about, route: '/about' },
    { label: t.footer.links.forCreators, route: '/for-creators' },
    { label: t.footer.links.forBrands, route: '/for-brands' },
    { label: t.footer.links.reviews, route: '/', sectionId: 'client-reviews' },
    { label: t.footer.links.calculator, route: '/', sectionId: 'calculator' },
    { label: t.footer.links.faq, route: '/', sectionId: 'faq' },
    { label: t.footer.links.bookMeeting, flow: 'book-demo' },
    { label: t.footer.links.page404, route: '/404' },
  ];

  return (
    <footer id="footer" className="footer is-v2 -mt-8 pt-8">
      <div className="padding-global">
        <div className="w-layout-blockcontainer container-large w-container">
          <div className="footer__padding">
            <div className="footer__wr">
              <h2 className="footer__title-2 _2">{t.footer.tagline}</h2>

              <div className="footer__b-1">
                <h2 className="footer__title-2 _1">{t.footer.tagline}</h2>

                <div className="footer__b-location _1">
                  <div className="footer__b-location-text">{t.footer.hqHeading}</div>
                  <div className="w-layout-grid f-location">
                    <div className="footer__location-list">
                      {OFFICE_LOCATIONS_COL1.map(renderLocationItem)}
                    </div>
                    <div className="footer__location-list">
                      {OFFICE_LOCATIONS_COL2.map(renderLocationItem)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation Links Column */}
              <div className="footer__b-2">
                {navItems.map((item) =>
                  item.flow ? (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => onOpenModal(item.flow!)}
                      className="footer__link bg-transparent border-0 text-left cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => onNavigate(item.route!, item.sectionId)}
                      className="footer__link bg-transparent border-0 text-left cursor-pointer"
                    >
                      {item.label}
                    </button>
                  )
                )}
              </div>

              {/* Contact CTA + Agency Details Card */}
              <div className="footer__b-3">
                <div className="w-layout-vflex f-form__wr">
                  <div className="f-form__title">{t.footer.speakTitle}</div>
                  <button
                    type="button"
                    onClick={() => onOpenModal('contact')}
                    className="btn pink-with-icon with-dot w-inline-block border-0 cursor-pointer"
                  >
                    <div>{t.footer.contactBtn}</div>
                  </button>
                </div>

                <div className="mt-6 text-xs text-white/75 space-y-1.5 leading-relaxed">
                  <div className="font-semibold text-white">
                    {SPORTIN_AGENCY.legalEntity} · {SPORTIN_AGENCY.brandName}
                  </div>
                  <div>{SPORTIN_AGENCY.address}</div>
                  <div>
                    <a
                      href={`mailto:${SPORTIN_AGENCY.email}`}
                      className="text-[#ffc5ec] no-underline hover:underline"
                    >
                      {SPORTIN_AGENCY.email}
                    </a>
                    {' · '}
                    <a
                      href={`tel:${SPORTIN_AGENCY.phoneHref}`}
                      className="text-white/90 no-underline hover:underline"
                    >
                      {SPORTIN_AGENCY.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="footer__line" />

            <div className="footer__cont">
              <div className="footer__cont-wr">
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  aria-label="SportIN Sweden Home"
                  className="footer__logo w-inline-block flex items-center bg-transparent border-0 cursor-pointer p-0"
                >
                  <MetapicLogo variant="light" className="h-[24px] w-auto object-contain" />
                </button>
                <div className="footer__b-links-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('/', 'faq')}
                    className="f-link__policy bg-transparent border-0 cursor-pointer p-0"
                  >
                    ICC Disclosure Compliance
                  </button>
                  <div className="footer-dot" />
                  <button
                    type="button"
                    onClick={() => onNavigate('/about')}
                    className="f-link__policy bg-transparent border-0 cursor-pointer p-0"
                  >
                    {t.footer.links.about}
                  </button>
                  <div className="footer-dot" />
                  <button
                    type="button"
                    onClick={() => onNavigate('/404')}
                    className="f-link__policy bg-transparent border-0 cursor-pointer p-0"
                  >
                    {t.footer.links.page404}
                  </button>
                </div>
              </div>

              <div className="f-link__policy">
                © 2026 {SPORTIN_AGENCY.brandName} ({SPORTIN_AGENCY.legalEntity})
              </div>

              <div className="footer__b-links-2">
                <a
                  href={SPORTIN_AGENCY.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="f-link__policy"
                >
                  {SPORTIN_AGENCY.instagramHandle}
                </a>
                <div className="footer-dot" />
                <a href={`mailto:${SPORTIN_AGENCY.email}`} className="f-link__policy">
                  {SPORTIN_AGENCY.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
