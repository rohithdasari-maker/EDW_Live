import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import MarketResearchHeroSection from './components/MarketResearchHeroSection';
import MarketResearchChallengesSection from './components/MarketResearchChallengesSection';
import MarketResearchFinancialImpactSection from './components/MarketResearchFinancialImpactSection';
import MarketResearchEDWSolutionSection from './components/MarketResearchEDWSolutionSection';
import MarketResearchDashboardsSection from './components/MarketResearchDashboardsSection';
import MarketResearchTechStackSection from './components/MarketResearchTechStackSection';
import MarketResearchClientJourneySection from './components/MarketResearchClientJourneySection';
import MarketResearchFinalCTASection from './components/MarketResearchFinalCTASection';

export default function MarketResearchPage() {
  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden">
      <Header />
      <MarketResearchHeroSection />
      <MarketResearchChallengesSection />
      <MarketResearchFinancialImpactSection />
      <MarketResearchEDWSolutionSection />
      <MarketResearchDashboardsSection />
      <MarketResearchTechStackSection />
      <MarketResearchClientJourneySection />
      <MarketResearchFinalCTASection />
      <Footer />
    </main>
  );
}
