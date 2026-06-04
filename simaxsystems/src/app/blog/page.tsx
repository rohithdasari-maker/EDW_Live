import { Metadata } from 'next';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import HeroSection from './components/HeroSection';
import BlogContent from './components/BlogContent';

export const metadata: Metadata = {
  title: 'Blog - Enterprise Data Insights & Perspectives | Simax Systems',
  description:
    'Thought leadership on data warehousing, industry trends, and digital transformation strategies that drive business success.',
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <BlogContent />
      <Footer />
    </main>
  );
}