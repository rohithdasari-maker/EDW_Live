import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import HeroSection from './components/HeroSection';
import SimaxDifferenceSection from './components/SimaxDifferenceSection';
import TeamExpertiseSection from './components/TeamExpertiseSection';
import TechnologyPartnershipsSection from './components/TechnologyPartnershipsSection';

export default function OurApproachPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <SimaxDifferenceSection />
      <TeamExpertiseSection />
      <TechnologyPartnershipsSection />
      <Footer />
    </main>
  );
}