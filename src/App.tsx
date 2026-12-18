import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ModalFlowType } from './data/metapicExactData';
import { Navbar } from './components/Navbar';
import { MetapicHero } from './components/MetapicHero';
import { AboutAndPartners } from './components/AboutAndPartners';
import { CommunityMeetChat } from './components/CommunityMeetChat';
import { WhyCalculatorFaqCta } from './components/WhyCalculatorFaqCta';
import { AppRoute, Footer } from './components/Footer';
import { MetapicModal } from './components/MetapicModal';
import { ForCreatorsPage } from './components/ForCreatorsPage';
import { ForBrandsPage } from './components/ForBrandsPage';
import { Custom404Page } from './components/Custom404Page';

function resolvePathToRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') return '/';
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
              <AboutAndPartners onNavigate={navigateTo} />
              <CommunityMeetChat onOpenModal={setModalFlow} />
              <WhyCalculatorFaqCta onOpenModal={setModalFlow} />
            </>
          )}

          {route === '/for-creators' && (
            <ForCreatorsPage
              onOpenModal={setModalFlow}
              onNavigate={navigateTo}
            />
          )}

          {route === '/for-brands' && (
            <ForBrandsPage
              onOpenModal={setModalFlow}
              onNavigate={navigateTo}
            />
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
  );
}
