import Link from 'next/link';
import { ChevronRightIcon } from '@heroicons/react/24/outline';

export default function HeroSection() {
  return (
    <section className="bg-navy pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6 min-h-0 flex items-center">
      <div className="max-w-5xl mx-auto text-left md:text-center">
        {/* Breadcrumb */}
        <div className="flex items-center justify-start md:justify-center gap-2 mb-6 sm:mb-8">
          <Link href="/homepage" className="text-white/80 hover:text-white text-xs sm:text-sm transition-colors">
            Home
          </Link>
          <ChevronRightIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold" />
          <span className="text-white text-xs sm:text-sm font-medium">Engagement Models</span>
        </div>

        {/* Headline */}
        <h1 className="font-serif text-white text-[28px] sm:text-[36px] md:text-[48px] lg:text-[56px] leading-[1.15] font-normal mb-5 sm:mb-8">
          Choose Your <span className="italic">Starting Point</span>
        </h1>

        {/* Description */}
        <p className="text-white/90 text-[15px] sm:text-base md:text-lg lg:text-xl leading-relaxed max-w-3xl md:mx-auto">
          We meet companies at different stages–whether you need clarity, a proof of concept, or a full enterprise data warehouse transformation.
        </p>
      </div>
    </section>
  );
}