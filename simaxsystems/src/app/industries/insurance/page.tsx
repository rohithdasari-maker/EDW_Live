import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import InsuranceHeroSection from './components/InsuranceHeroSection';
import InsuranceChallengesSection from './components/InsuranceChallengesSection';
import InsuranceFinancialImpactSection from './components/InsuranceFinancialImpactSection';
import InsuranceEDWSolutionSection from './components/InsuranceEDWSolutionSection';
import InsuranceDashboardsSection from './components/InsuranceDashboardsSection';
import InsuranceTechStackSection from './components/InsuranceTechStackSection';
import InsuranceClientJourneySection from './components/InsuranceClientJourneySection';
import InsuranceFinalCTASection from './components/InsuranceFinalCTASection';

export default function InsurancePage() {
  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden">
      <Header />
      <InsuranceHeroSection />
      <InsuranceChallengesSection />
      <InsuranceFinancialImpactSection />
      <InsuranceEDWSolutionSection />
      <InsuranceDashboardsSection />
      <InsuranceTechStackSection />
      <InsuranceClientJourneySection />
      <InsuranceFinalCTASection />
      <Footer />
    </main>
  );
}
