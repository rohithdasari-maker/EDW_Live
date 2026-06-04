import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import HeroSection from './components/HeroSection';
import FinancialChallengesSection from './components/FinancialChallengesSection';
import FinancialImpactSection from './components/FinancialImpactSection';
import SimaxFinancialEDWSolutionSection from './components/SimaxFinancialEDWSolutionSection';
import FinancialDashboardsSection from './components/FinancialDashboardsSection';
import TechnologyStackSection from './components/TechnologyStackSection';
import FinancialClientJourneySection from './components/FinancialClientJourneySection';
import FinalCTASection from './components/FinalCTASection';

export default function FinancialServicesPage() {
  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden">
      <Header />
      <HeroSection />
      <FinancialChallengesSection />
      <FinancialImpactSection />
      <SimaxFinancialEDWSolutionSection />
      <FinancialDashboardsSection />
      <TechnologyStackSection />
      <FinancialClientJourneySection />
      <FinalCTASection />
      <Footer />
    </main>
  );
}