import { Metadata } from 'next';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import HeroSection from './components/HeroSection';
import CommitmentLevelSection from './components/CommitmentLevelSection';
import DecisionGuideIntro from './components/DecisionGuideIntro';
import InteractiveFlowchart from './components/InteractiveFlowchart';

export const metadata: Metadata = {
  title: 'Engagement Models - Simax Systems',
  description:
    'Choose your starting point. Simax meets companies at different stages–whether you need clarity, a proof of concept, or a full enterprise data warehouse transformation.',
  keywords:
    'engagement models, data warehouse assessment, embedded data scientist, EDW implementation, data consulting',
};

export default function EngagementModelsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <HeroSection />
      
      <CommitmentLevelSection />
      
      <DecisionGuideIntro />
      
      <InteractiveFlowchart />
      
      <Footer />
    </main>
  );
}