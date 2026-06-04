import { Metadata } from 'next';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import EDWExplainedSection from './components/EDWExplainedSection';
import SimaxMethodologySection from './components/SimaxMethodologySection';
import TechnologyStackSection from './components/TechnologyStackSection';
import MeasurableOutcomesSection from './components/MeasurableOutcomesSection';

export const metadata: Metadata = {
  title: 'Solutions - Enterprise Data Warehousing | Simax Systems',
  description:
    'Discover how Simax Systems transforms enterprise data through proven EDW methodology, flexible technology selection, and measurable business outcomes.',
  keywords:
    'enterprise data warehousing, EDW solutions, data warehouse implementation, Simax methodology, business intelligence, data analytics',
  openGraph: {
    title: 'Enterprise Data Warehousing Solutions | Simax Systems',
    description:
      'From assessment to intelligence: Learn how Simax delivers enterprise data warehousing with transparent methodology and proven results.',
    type: 'website',
    url: 'https://simax-systems.com/solutions',
  },
};

export default function SolutionsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      
      <EDWExplainedSection />
      
      <SimaxMethodologySection />
      
      <TechnologyStackSection />
      
      <MeasurableOutcomesSection />
      
      <Footer />
    </main>
  );
}