import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import FMCGHeroSection from './components/FMCGHeroSection';
import FMCGChallengesSection from './components/FMCGChallengesSection';
import FMCGFinancialImpactSection from './components/FMCGFinancialImpactSection';
import FMCGEDWSolutionSection from './components/FMCGEDWSolutionSection';
import FMCGDashboardsSection from './components/FMCGDashboardsSection';
import FMCGTechStackSection from './components/FMCGTechStackSection';
import FMCGClientJourneySection from './components/FMCGClientJourneySection';
import FMCGFinalCTASection from './components/FMCGFinalCTASection';

export default function CPGFMCGPage() {
  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden">
      <Header />
      <FMCGHeroSection />
      <FMCGChallengesSection />
      <FMCGFinancialImpactSection />
      <FMCGEDWSolutionSection />
      <FMCGDashboardsSection />
      <FMCGTechStackSection />
      <FMCGClientJourneySection />
      <FMCGFinalCTASection />
      <Footer />
    </main>
  );
}
