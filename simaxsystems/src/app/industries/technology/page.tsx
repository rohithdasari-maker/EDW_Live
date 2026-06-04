import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import TechnologyHeroSection from './components/TechnologyHeroSection';
import TechnologyChallengesSection from './components/TechnologyChallengesSection';
import TechnologyFinancialImpactSection from './components/TechnologyFinancialImpactSection';
import TechnologyEDWSolutionSection from './components/TechnologyEDWSolutionSection';
import TechnologyDashboardsSection from './components/TechnologyDashboardsSection';
import TechnologyTechStackSection from './components/TechnologyTechStackSection';
import TechnologyClientJourneySection from './components/TechnologyClientJourneySection';
import TechnologyFinalCTASection from './components/TechnologyFinalCTASection';

export default function TechnologyPage() {
  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden">
      <Header />
      <TechnologyHeroSection />
      <TechnologyChallengesSection />
      <TechnologyFinancialImpactSection />
      <TechnologyEDWSolutionSection />
      <TechnologyDashboardsSection />
      <TechnologyTechStackSection />
      <TechnologyClientJourneySection />
      <TechnologyFinalCTASection />
      <Footer />
    </main>
  );
}
