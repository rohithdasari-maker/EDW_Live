import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import EducationHeroSection from './components/EducationHeroSection';
import EducationChallengesSection from './components/EducationChallengesSection';
import EducationFinancialImpactSection from './components/EducationFinancialImpactSection';
import EducationEDWSolutionSection from './components/EducationEDWSolutionSection';
import EducationDashboardsSection from './components/EducationDashboardsSection';
import EducationTechStackSection from './components/EducationTechStackSection';
import EducationClientJourneySection from './components/EducationClientJourneySection';
import EducationFinalCTASection from './components/EducationFinalCTASection';

export default function EducationPage() {
  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden">
      <Header />
      <EducationHeroSection />
      <EducationChallengesSection />
      <EducationFinancialImpactSection />
      <EducationEDWSolutionSection />
      <EducationDashboardsSection />
      <EducationTechStackSection />
      <EducationClientJourneySection />
      <EducationFinalCTASection />
      <Footer />
    </main>
  );
}
