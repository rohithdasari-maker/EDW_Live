import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import HeroSection from './components/HeroSection';
import PharmaLeadershipChallengesSection from './components/PharmaLeadershipChallengesSection';
import FinancialImpactSection from './components/FinancialImpactSection';
import SimaxPharmaEDWSolutionSection from './components/SimaxPharmaEDWSolutionSection';
import PharmaDashboardsSection from './components/PharmaDashboardsSection';
import TechnologyStackSection from './components/TechnologyStackSection';
import PharmaClientJourneySection from './components/PharmaClientJourneySection';
import FinalCTASection from './components/FinalCTASection';

export default function PharmaceuticalPage() {
  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden">
      <Header />
      <HeroSection />
      <PharmaLeadershipChallengesSection />
      <FinancialImpactSection />
      <SimaxPharmaEDWSolutionSection />
      <PharmaDashboardsSection />
      <TechnologyStackSection />
      <PharmaClientJourneySection />
      <FinalCTASection />
      <Footer />
    </main>
  );
}