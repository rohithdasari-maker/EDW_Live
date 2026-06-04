import React from 'react';
import { ClockIcon, ArrowsRightLeftIcon, ServerIcon, FunnelIcon } from '@heroicons/react/24/outline';

export default function LeadershipBlindSpotSection() {
  return (
    <section className="bg-[#F8F6F3] py-12 sm:py-16 md:py-24 min-h-0 flex items-center">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        {/* Eyebrow Text */}
        <p className="text-[#C5A572] text-xs sm:text-sm font-semibold uppercase tracking-[1.5px] text-left md:text-center mb-4 sm:mb-6">
          THE PROBLEM
        </p>

        {/* Headline */}
        <h2 className="font-['Playfair_Display'] text-[#1B2845] text-[26px] sm:text-[32px] md:text-[40px] lg:text-[44px] font-bold text-left md:text-center leading-tight mb-4 sm:mb-6">
          Are You Making Million-Dollar Decisions{' '}
          <span className="block sm:inline">on Incomplete Data?</span>
        </h2>

        {/* Subheadline */}
        <p className="text-[#3A3D42] text-[15px] sm:text-[17px] md:text-[20px] text-left md:text-center max-w-[800px] md:mx-auto leading-relaxed mb-8 sm:mb-12 md:mb-[60px]">
          Most C-suites believe they have &quot;good enough&quot; reporting.{' '}
          <span className="block sm:inline">Then they discover what they&apos;ve been missing.</span>
        </p>

        {/* Four-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12 md:mb-[60px]">
          {/* Column 1: Delayed Insights */}
          <div className="bg-white p-5 sm:p-6 md:p-8 rounded-lg shadow-sm text-left md:text-center">
            <ClockIcon className="w-7 h-7 sm:w-8 sm:h-8 text-[#C5A572] mb-3 sm:mb-4 md:mx-auto" />
            <h3 className="text-[#1B2845] text-[17px] sm:text-[20px] font-bold mb-3 sm:mb-4">
              DELAYED INSIGHTS
            </h3>
            <p className="text-[#3A3D42] text-[14px] sm:text-[16px] leading-relaxed">
              Your month-end arrives 5 days late. By then, the market moved.
            </p>
          </div>

          {/* Column 2: Conflicting KPIs */}
          <div className="bg-white p-5 sm:p-6 md:p-8 rounded-lg shadow-sm text-left md:text-center">
            <ArrowsRightLeftIcon className="w-7 h-7 sm:w-8 sm:h-8 text-[#C5A572] mb-3 sm:mb-4 md:mx-auto" />
            <h3 className="text-[#1B2845] text-[17px] sm:text-[20px] font-bold mb-3 sm:mb-4">
              CONFLICTING KPIS
            </h3>
            <p className="text-[#3A3D42] text-[14px] sm:text-[16px] leading-relaxed">
              ERP says one number. CRM says another. Which do you trust?
            </p>
          </div>

          {/* Column 3: Siloed Systems */}
          <div className="bg-white p-5 sm:p-6 md:p-8 rounded-lg shadow-sm text-left md:text-center">
            <ServerIcon className="w-7 h-7 sm:w-8 sm:h-8 text-[#C5A572] mb-3 sm:mb-4 md:mx-auto" />
            <h3 className="text-[#1B2845] text-[17px] sm:text-[20px] font-bold mb-3 sm:mb-4">
              SILOED SYSTEMS
            </h3>
            <p className="text-[#3A3D42] text-[14px] sm:text-[16px] leading-relaxed">
              Finance, Operations, Sales–each with their own &quot;truth.&quot;
            </p>
          </div>

          {/* Column 4: Revenue Leaks */}
          <div className="bg-white p-5 sm:p-6 md:p-8 rounded-lg shadow-sm text-left md:text-center">
            <FunnelIcon className="w-7 h-7 sm:w-8 sm:h-8 text-[#C5A572] mb-3 sm:mb-4 md:mx-auto" />
            <h3 className="text-[#1B2845] text-[17px] sm:text-[20px] font-bold mb-3 sm:mb-4">
              REVENUE LEAKS
            </h3>
            <p className="text-[#3A3D42] text-[14px] sm:text-[16px] leading-relaxed">
              You can&apos;t optimize what you can&apos;t see. Or measure.
            </p>
          </div>
        </div>

        {/* Consequence Statement and CTA - Horizontal Layout */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-start md:justify-between gap-6 md:gap-12">
          {/* Quote on Left */}
          <div className="border-l-4 border-[#C5A572] pl-4 sm:pl-6 flex-1 min-w-0">
            <p className="text-[#3A3D42] text-[15px] sm:text-[17px] md:text-[18px] italic leading-relaxed">
              &quot;The cost isn&apos;t just frustration. It&apos;s missed opportunities, delayed decisions, and competitive disadvantage.&quot;
            </p>
          </div>

          {/* CTA Button on Right */}
          <div className="flex-shrink-0 w-full md:w-auto">
            <button className="w-full md:w-auto min-h-[48px] border-2 border-[#1B2845] text-[#1B2845] px-6 sm:px-8 py-4 rounded-lg font-semibold text-[14px] sm:text-[16px] hover:bg-[#1B2845] hover:text-white transition-all duration-300 active:scale-[0.98]">
              See How EDW Solves This →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}