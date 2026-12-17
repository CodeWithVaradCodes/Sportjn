import { useState } from 'react';
import {
  AWARD_BADGES,
  ModalFlowType,
  OFFICE_LOCATIONS_COL1,
  OFFICE_LOCATIONS_COL2,
} from '../data/metapicExactData';
import { MetapicLogo } from './MetapicLogo';

interface FooterProps {
  onOpenModal: (flow: ModalFlowType) => void;
}

const FOOTER_LINKS = [
  { label: 'For Creators', href: '#collaboration', flow: null },
  { label: 'For Brands', href: '#about', flow: null },
  { label: 'Industries', href: '#why', flow: null },
  { label: 'Locations', href: '#meet', flow: null },
  { label: 'Career', href: '#footer', flow: 'contact' as ModalFlowType },
  { label: 'About', href: '#about', flow: null },
  { label: 'Newsroom', href: '#reviews', flow: null },
  { label: 'Brand programs', href: '#product', flow: null },
];

export function Footer({ onOpenModal }: FooterProps) {
  const [openCity, setOpenCity] = useState<string | null>(null);

  const renderLocationItem = (office: { city: string; address: string }) => {
    const isOpen = openCity === office.city;
    return (
      <div key={office.city} className="w-layout-vflex footer_loc">
        <button
          type="button"
          onClick={() => setOpenCity(isOpen ? null : office.city)}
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

  return (
    <footer id="footer" className="footer is-v2 -mt-8 pt-8">
      <div className="padding-global">
        <div className="w-layout-blockcontainer container-large w-container">
          <div className="footer__padding">
            <div className="footer__wr">
              <h2 className="footer__title-2 _2">
                The platform where creativity meets conversion
              </h2>

              <div className="footer__b-1">
                <h2 className="footer__title-2 _1">
                  The platform where creativity meets conversion
                </h2>

                <div className="footer__b-location _1">
                  <div className="footer__b-location-text">We have 8 locations:</div>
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
                {FOOTER_LINKS.map((item) =>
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
                    <a key={item.label} href={item.href} className="footer__link">
                      {item.label}
                    </a>
                  )
                )}
              </div>

              {/* Contact CTA + 3 Official Metapic Awards */}
              <div className="footer__b-3 mp-awards-column">
                <div className="w-layout-vflex f-form__wr">
                  <div className="f-form__title">
                    From which support team do you want to be contacted?
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenModal('contact')}
                    className="btn pink-with-icon with-dot w-inline-block border-0 cursor-pointer"
                  >
                    <div>Contact Us</div>
                  </button>
                </div>

                {/* Exact 3 Metapic Awards Strip (.mp-footer-awards) */}
                <div
                  id="mp-footer-awards"
                  aria-label="Industry awards"
                  className="grid grid-cols-3 items-center gap-4 w-full max-w-[320px] mt-6 overflow-hidden"
                >
                  {AWARD_BADGES.map((award) => (
                    <div
                      key={award.key}
                      className="mp-award flex items-center justify-center h-[56px] min-w-0 overflow-hidden rounded"
                      title={award.name}
                    >
                      <img
                        src={award.src}
                        alt={award.name}
                        className={`block object-contain max-w-full ${
                          award.key === 'eaa'
                            ? 'w-[88px] h-[44px]'
                            : award.key === 'pmd'
                            ? 'w-[96px] h-[38px]'
                            : 'max-w-[110px] max-h-[56px]'
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="footer__line" />

            <div className="footer__cont">
              <div className="footer__cont-wr">
                <a href="#hero" aria-current="page" className="footer__logo w-inline-block w--current flex items-center">
                  <MetapicLogo variant="light" className="h-[24px] w-auto object-contain" />
                </a>
                <div className="footer__b-links-2">
                  <a href="#faq" className="f-link__policy">Privacy Policy</a>
                  <div className="footer-dot" />
                  <a href="#faq" className="f-link__policy">Terms &amp; Conditions</a>
                  <div className="footer-dot" />
                  <a href="#faq" className="f-link__policy">Advertiser Terms</a>
                  <div className="footer-dot" />
                  <a href="#faq" className="f-link__policy">Self-Service Terms</a>
                  <div className="footer-dot" />
                  <a href="#faq" className="f-link__policy">Imprint</a>
                </div>
              </div>

              <div className="f-link__policy">© 2026 SportIN Sweden</div>

              <div className="footer__b-links-2">
                <a
                  href="https://www.instagram.com/metapicuk/?hl=en"
                  target="_blank"
                  rel="noreferrer"
                  className="f-link__policy"
                >
                  Instagram
                </a>
                <div className="footer-dot" />
                <a
                  href="https://www.linkedin.com/company/metapic/?originalSubdomain=se"
                  target="_blank"
                  rel="noreferrer"
                  className="f-link__policy"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
