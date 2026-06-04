import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import TelecomHeroSection from './components/TelecomHeroSection';
import TelecomChallengesSection from './components/TelecomChallengesSection';
import TelecomFinancialImpactSection from './components/TelecomFinancialImpactSection';
import TelecomEDWSolutionSection from './components/TelecomEDWSolutionSection';
import TelecomDashboardsSection from './components/TelecomDashboardsSection';
import TelecomTechStackSection from './components/TelecomTechStackSection';
import TelecomClientJourneySection from './components/TelecomClientJourneySection';
import TelecomFinalCTASection from './components/TelecomFinalCTASection';

export default function TelecommunicationsPage() {
  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden">
      <Header />
      <TelecomHeroSection />
      <TelecomChallengesSection />
      <TelecomFinancialImpactSection />
      <TelecomEDWSolutionSection />
      <TelecomDashboardsSection />
      <TelecomTechStackSection />
      <TelecomClientJourneySection />
      <TelecomFinalCTASection />
      <Footer />
    </main>
  );
}
