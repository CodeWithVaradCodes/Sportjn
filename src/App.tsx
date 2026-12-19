import { useCallback, useEffect, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { ModalFlowType } from './data/metapicExactData';
import { LanguageProvider } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { MetapicHero } from './components/MetapicHero';
import { AboutAndPartners } from './components/AboutAndPartners';
import { CommunityMeetChat } from './components/CommunityMeetChat';
import { WhyCalculatorFaqCta } from './components/WhyCalculatorFaqCta';
import { AppRoute, Footer } from './components/Footer';
import { MetapicModal } from './components/MetapicModal';
import { ForCreatorsPage } from './components/ForCreatorsPage';
import { ForBrandsPage } from './components/ForBrandsPage';
import { AboutUsPage } from './components/AboutUsPage';
import { Custom404Page } from './components/Custom404Page';

function resolvePathToRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') return '/';
  if (clean === '/about') return '/about';
  if (clean === '/for-creators') return '/for-creators';
  if (clean === '/for-brands') return '/for-brands';
  return '/404';
}

export default function App() {
  const [modalFlow, setModalFlow] = useState<ModalFlowType | null>(null);
  const [route, setRoute] = useState<AppRoute>(() =>
    resolvePathToRoute(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolvePathToRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = useCallback((nextRoute: AppRoute, sectionId?: string) => {
    const targetPath = nextRoute === '/' ? '/' : nextRoute;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(nextRoute);

    if (sectionId && nextRoute === '/') {
      window.requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 60);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen flex flex-col bg-white text-black overflow-x-clip">
          <Navbar
            currentRoute={route}
            onOpenModal={setModalFlow}
            onNavigate={navigateTo}
          />

          <main className="flex-1 relative z-[5] bg-white">
            {route === '/' && (
              <>
                <MetapicHero onOpenModal={setModalFlow} />
                <AboutAndPartners onNavigate={navigateTo} onOpenModal={setModalFlow} />
                <CommunityMeetChat onOpenModal={setModalFlow} />
                <WhyCalculatorFaqCta onOpenModal={setModalFlow} />
              </>
            )}

            {route === '/about' && (
              <motion.div
                key="about-page"
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <AboutUsPage onOpenModal={setModalFlow} onNavigate={navigateTo} />
              </motion.div>
            )}

            {route === '/for-creators' && (
              <div className="bg-[#111319]">
                <motion.div
                  key="creators-page"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ForCreatorsPage
                    onOpenModal={setModalFlow}
                    onNavigate={navigateTo}
                  />
                </motion.div>
              </div>
            )}

            {route === '/for-brands' && (
              <div className="bg-[#141b29]">
                <motion.div
                  key="brands-page"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ForBrandsPage
                    onOpenModal={setModalFlow}
                    onNavigate={navigateTo}
                  />
                </motion.div>
              </div>
            )}

            {route === '/404' && <Custom404Page onNavigate={navigateTo} />}
          </main>

          <Footer onOpenModal={setModalFlow} onNavigate={navigateTo} />

          <MetapicModal
            flow={modalFlow}
            onClose={() => setModalFlow(null)}
            onSwitchFlow={setModalFlow}
          />
        </div>
      </MotionConfig>
    </LanguageProvider>
  );
}
