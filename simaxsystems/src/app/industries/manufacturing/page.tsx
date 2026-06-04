import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import ManufacturingHeroSection from './components/ManufacturingHeroSection';
import ManufacturingChallengesSection from './components/ManufacturingChallengesSection';
import ManufacturingFinancialImpactSection from './components/ManufacturingFinancialImpactSection';
import ManufacturingEDWSolutionSection from './components/ManufacturingEDWSolutionSection';
import ManufacturingDashboardsSection from './components/ManufacturingDashboardsSection';
import ManufacturingTechStackSection from './components/ManufacturingTechStackSection';
import ManufacturingClientJourneySection from './components/ManufacturingClientJourneySection';
import ManufacturingFinalCTASection from './components/ManufacturingFinalCTASection';

export default function ManufacturingPage() {
  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden">
      <Header />
      <ManufacturingHeroSection />
      <ManufacturingChallengesSection />
      <ManufacturingFinancialImpactSection />
      <ManufacturingEDWSolutionSection />
      <ManufacturingDashboardsSection />
      <ManufacturingTechStackSection />
      <ManufacturingClientJourneySection />
      <ManufacturingFinalCTASection />
      <Footer />
    </main>
  );
}
