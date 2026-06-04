import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import HeroSection from './components/HeroSection';
import RetailChallengesSection from './components/RetailChallengesSection';
import FinancialImpactSection from './components/FinancialImpactSection';
import SimaxRetailEDWSolutionSection from './components/SimaxRetailEDWSolutionSection';
import RetailDashboardsSection from './components/RetailDashboardsSection';
import TechnologyStackSection from './components/TechnologyStackSection';
import RetailClientJourneySection from './components/RetailClientJourneySection';
import FinalCTASection from './components/FinalCTASection';

export default function RetailPage() {
  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden">
      <Header />
      <HeroSection />
      <RetailChallengesSection />
      <FinancialImpactSection />
      <SimaxRetailEDWSolutionSection />
      <RetailDashboardsSection />
      <TechnologyStackSection />
      <RetailClientJourneySection />
      <FinalCTASection />
      <Footer />
    </main>
  );
}