import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import OilGasHeroSection from './components/OilGasHeroSection';
import OilGasChallengesSection from './components/OilGasChallengesSection';
import OilGasFinancialImpactSection from './components/OilGasFinancialImpactSection';
import OilGasEDWSolutionSection from './components/OilGasEDWSolutionSection';
import OilGasDashboardsSection from './components/OilGasDashboardsSection';
import OilGasTechStackSection from './components/OilGasTechStackSection';
import OilGasClientJourneySection from './components/OilGasClientJourneySection';
import OilGasFinalCTASection from './components/OilGasFinalCTASection';

export default function OilGasPage() {
  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden">
      <Header />
      <OilGasHeroSection />
      <OilGasChallengesSection />
      <OilGasFinancialImpactSection />
      <OilGasEDWSolutionSection />
      <OilGasDashboardsSection />
      <OilGasTechStackSection />
      <OilGasClientJourneySection />
      <OilGasFinalCTASection />
      <Footer />
    </main>
  );
}
