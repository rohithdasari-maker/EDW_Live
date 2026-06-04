import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import EnergyHeroSection from './components/EnergyHeroSection';
import EnergyChallengesSection from './components/EnergyChallengesSection';
import EnergyFinancialImpactSection from './components/EnergyFinancialImpactSection';
import EnergyEDWSolutionSection from './components/EnergyEDWSolutionSection';
import EnergyDashboardsSection from './components/EnergyDashboardsSection';
import EnergyTechStackSection from './components/EnergyTechStackSection';
import EnergyClientJourneySection from './components/EnergyClientJourneySection';
import EnergyFinalCTASection from './components/EnergyFinalCTASection';

export default function EnergyUtilitiesPage() {
  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden">
      <Header />
      <EnergyHeroSection />
      <EnergyChallengesSection />
      <EnergyFinancialImpactSection />
      <EnergyEDWSolutionSection />
      <EnergyDashboardsSection />
      <EnergyTechStackSection />
      <EnergyClientJourneySection />
      <EnergyFinalCTASection />
      <Footer />
    </main>
  );
}
