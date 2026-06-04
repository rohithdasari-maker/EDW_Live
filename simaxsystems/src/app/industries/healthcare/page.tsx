import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import HealthcareHeroSection from './components/HealthcareHeroSection';
import HealthcareChallengesSection from './components/HealthcareChallengesSection';
import HealthcareFinancialImpactSection from './components/HealthcareFinancialImpactSection';
import HealthcareEDWSolutionSection from './components/HealthcareEDWSolutionSection';
import HealthcareDashboardsSection from './components/HealthcareDashboardsSection';
import HealthcareTechStackSection from './components/HealthcareTechStackSection';
import HealthcareClientJourneySection from './components/HealthcareClientJourneySection';
import HealthcareFinalCTASection from './components/HealthcareFinalCTASection';

export default function HealthcarePage() {
  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden">
      <Header />
      <HealthcareHeroSection />
      <HealthcareChallengesSection />
      <HealthcareFinancialImpactSection />
      <HealthcareEDWSolutionSection />
      <HealthcareDashboardsSection />
      <HealthcareTechStackSection />
      <HealthcareClientJourneySection />
      <HealthcareFinalCTASection />
      <Footer />
    </main>
  );
}
