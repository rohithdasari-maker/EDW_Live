import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import TransportationHeroSection from './components/TransportationHeroSection';
import TransportationChallengesSection from './components/TransportationChallengesSection';
import TransportationFinancialImpactSection from './components/TransportationFinancialImpactSection';
import TransportationEDWSolutionSection from './components/TransportationEDWSolutionSection';
import TransportationDashboardsSection from './components/TransportationDashboardsSection';
import TransportationTechStackSection from './components/TransportationTechStackSection';
import TransportationClientJourneySection from './components/TransportationClientJourneySection';
import TransportationFinalCTASection from './components/TransportationFinalCTASection';

export default function TransportationPage() {
  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden">
      <Header />
      <TransportationHeroSection />
      <TransportationChallengesSection />
      <TransportationFinancialImpactSection />
      <TransportationEDWSolutionSection />
      <TransportationDashboardsSection />
      <TransportationTechStackSection />
      <TransportationClientJourneySection />
      <TransportationFinalCTASection />
      <Footer />
    </main>
  );
}
