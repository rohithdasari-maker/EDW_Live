import { Metadata } from 'next';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import HeroSection from './components/HeroSection';
import LeadershipBlindSpotSection from './components/LeadershipBlindSpotSection';
import HowSimaxSolvesSection from './components/HowSimaxSolvesSection';
import MethodologySection from './components/MethodologySection';
import EngagementModelsSection from './components/EngagementModelsSection';
import TechnologyFoundationSection from './components/TechnologyFoundationSection';
import IndustriesSection from './components/IndustriesSection';
import WhySimaxSection from './components/WhySimaxSection';
import FAQConcernsSection from './components/FAQConcernsSection';
import FinalCTABookingSection from './components/FinalCTABookingSection';







export const metadata: Metadata = {
  title: 'Simax Systems - Enterprise Data Unification Platform',
  description:
    'End data chaos. Simax unifies 200+ enterprise data sources into one intelligent platform. Transform fragmented data into unified intelligence in 30 days with zero disruption.',
  keywords:
    'enterprise data management, data integration, data unification, business intelligence, data analytics, enterprise software, data silos solution',
  openGraph: {
    title: 'Simax Systems - Your Data. Finally Working.',
    description:
      'Join 500+ enterprises who unified their data with Simax. 30-day deployment, zero downtime, guaranteed ROI.',
    type: 'website',
    url: 'https://simax-systems.com',
  },
};

export default function Homepage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <HeroSection />
      
      <LeadershipBlindSpotSection />
      
      <HowSimaxSolvesSection />
      
      <MethodologySection />
      
      <EngagementModelsSection />
      
      <TechnologyFoundationSection />
      
      <IndustriesSection />
      
      <WhySimaxSection />
      
      <FAQConcernsSection />
      
      <FinalCTABookingSection />
      
      <Footer />
    </main>
  );
}