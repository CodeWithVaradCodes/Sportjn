import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ModalFlowType } from './data/metapicExactData';
import { Navbar } from './components/Navbar';
import { MetapicHero } from './components/MetapicHero';
import { AboutAndPartners } from './components/AboutAndPartners';
import { CommunityMeetChat } from './components/CommunityMeetChat';
import { WhyCalculatorFaqCta } from './components/WhyCalculatorFaqCta';
import { Footer } from './components/Footer';
import { MetapicModal } from './components/MetapicModal';

export default function App() {
  const [modalFlow, setModalFlow] = useState<ModalFlowType | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-black overflow-x-clip">
        <Navbar onOpenModal={setModalFlow} />

        <main className="flex-1 relative z-[5] bg-white">
          <MetapicHero onOpenModal={setModalFlow} />
          <AboutAndPartners onOpenModal={setModalFlow} />
          <CommunityMeetChat onOpenModal={setModalFlow} />
          <WhyCalculatorFaqCta onOpenModal={setModalFlow} />
        </main>

        <Footer onOpenModal={setModalFlow} />

        <MetapicModal
          flow={modalFlow}
          onClose={() => setModalFlow(null)}
          onSwitchFlow={setModalFlow}
        />
      </div>
    </MotionConfig>
  );
}
