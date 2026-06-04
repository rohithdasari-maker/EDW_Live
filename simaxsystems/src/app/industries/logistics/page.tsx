import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import HeroSection from './components/HeroSection';
import LogisticsChallengesSection from './components/LogisticsChallengesSection';
import FinancialImpactSection from './components/FinancialImpactSection';
import SimaxLogisticsEDWSolutionSection from './components/SimaxLogisticsEDWSolutionSection';
import LogisticsDashboardsSection from './components/LogisticsDashboardsSection';
import TechnologyStackSection from './components/TechnologyStackSection';
import LogisticsClientJourneySection from './components/LogisticsClientJourneySection';
import FinalCTASection from './components/FinalCTASection';

export default function LogisticsPage() {
  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden">
      <Header />
      <HeroSection />
      <LogisticsChallengesSection />
      <FinancialImpactSection />
      <SimaxLogisticsEDWSolutionSection />
      <LogisticsDashboardsSection />
      <TechnologyStackSection />
      <LogisticsClientJourneySection />
      <FinalCTASection />
      <Footer />
    </main>
  );
}