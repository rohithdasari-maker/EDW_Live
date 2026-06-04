import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import HospitalityHeroSection from './components/HospitalityHeroSection';
import HospitalityChallengesSection from './components/HospitalityChallengesSection';
import HospitalityFinancialImpactSection from './components/HospitalityFinancialImpactSection';
import HospitalityEDWSolutionSection from './components/HospitalityEDWSolutionSection';
import HospitalityDashboardsSection from './components/HospitalityDashboardsSection';
import HospitalityTechStackSection from './components/HospitalityTechStackSection';
import HospitalityClientJourneySection from './components/HospitalityClientJourneySection';
import HospitalityFinalCTASection from './components/HospitalityFinalCTASection';

export default function HospitalityTravelPage() {
  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden">
      <Header />
      <HospitalityHeroSection />
      <HospitalityChallengesSection />
      <HospitalityFinancialImpactSection />
      <HospitalityEDWSolutionSection />
      <HospitalityDashboardsSection />
      <HospitalityTechStackSection />
      <HospitalityClientJourneySection />
      <HospitalityFinalCTASection />
      <Footer />
    </main>
  );
}
