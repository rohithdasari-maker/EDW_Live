import Link from 'next/link';
import { ChevronRightIcon } from '@heroicons/react/24/outline';

export default function HeroSection() {
  return (
    <section className="bg-white pt-24 sm:pt-28 md:pt-32 pb-10 sm:pb-16 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto text-left md:text-center">
        {/* Breadcrumb */}
        <div className="flex items-center justify-start md:justify-center gap-2 mb-6 sm:mb-8">
          <Link href="/homepage" className="text-navy/70 hover:text-navy text-xs sm:text-sm transition-colors">
            Home
          </Link>
          <ChevronRightIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold flex-shrink-0" />
          <span className="text-navy text-xs sm:text-sm font-medium">Resources</span>
        </div>

        {/* Headline */}
        <h1 className="font-serif text-navy text-[28px] sm:text-[36px] md:text-[56px] leading-[1.15] font-bold mb-4 sm:mb-6">
          Enterprise Data Insights & <span className="italic">Perspectives</span>
        </h1>

        {/* Supporting Text */}
        <p className="text-charcoal text-[15px] sm:text-base md:text-xl leading-relaxed max-w-4xl md:mx-auto">
          Thought leadership on data warehousing, industry trends, and digital transformation strategies that drive business success.
        </p>
      </div>
    </section>
  );
}