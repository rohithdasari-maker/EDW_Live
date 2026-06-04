import { BuildingLibraryIcon, ExclamationTriangleIcon, DocumentTextIcon, BriefcaseIcon } from '@heroicons/react/24/outline';

interface ProblemCard {
  id: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  currentState: string;
  withEDW: string;
}

const problemCards: ProblemCard[] = [
  {
    id: 'card_1',
    icon: BuildingLibraryIcon,
    title: 'CUSTOMER 360 FRAGMENTATION',
    description: 'Can you see a complete customer view—all accounts, loans, cards, investments—in one place? Can you calculate true CLV?',
    currentState: 'Data locked in silos (core banking, cards, wealth).',
    withEDW: 'Single customer truth, unified profitability.'
  },
  {
    id: 'card_2',
    icon: ExclamationTriangleIcon,
    title: 'REAL-TIME FRAUD & RISK BLINDNESS',
    description: 'Can you detect anomalous transactions in real-time? Can you flag high-risk customers before losses occur?',
    currentState: 'Batch processing, next-day alerts, reactive.',
    withEDW: 'Real-time risk scoring, proactive intervention.'
  },
  {
    id: 'card_3',
    icon: DocumentTextIcon,
    title: 'REGULATORY REPORTING NIGHTMARE',
    description: 'Can you generate AML/CFT, BASEL III, or RBI compliance reports—on demand—without a 2-week scramble?',
    currentState: 'Manual data extraction, error-prone, slow.',
    withEDW: 'Automated regulatory dashboards, audit-ready.'
  },
  {
    id: 'card_4',
    icon: BriefcaseIcon,
    title: 'LOAN PORTFOLIO PERFORMANCE GUESSWORK',
    description: 'Which loan segments are most profitable? Which have the highest NPA risk? Which branches excel at collections?',
    currentState: 'Monthly reports, lagging indicators.',
    withEDW: 'Daily portfolio analytics, predictive risk.'
  }
];

export default function FinancialChallengesSection() {
  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-cream px-4 sm:px-6 lg:px-8 xl:px-12 w-full md:min-h-screen md:flex md:items-center">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-navy text-2xl sm:text-3xl md:text-4xl xl:text-[3rem] leading-[1.2] font-bold mb-6">
            Does This Sound <span className="italic">Familiar?</span>
          </h2>
        </div>

        {/* Problem Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {problemCards.map((card) => {
            const IconComponent = card.icon;
            return (
              <div
                key={card.id}
                className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-lg hover:border-gold transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center text-gold mb-6">
                  <IconComponent className="w-8 h-8" />
                </div>

                {/* Content */}
                <h3 className="font-serif text-navy text-xl font-bold mb-3">
                  {card.title}
                </h3>
                <p className="text-charcoal text-base leading-[1.6] mb-4">
                  {card.description}
                </p>

                {/* Comparison */}
                <div className="pt-4 border-t border-gray-200 space-y-2">
                  <div>
                    <span className="text-red-600 text-sm font-semibold">Most banks:</span>
                    <p className="text-charcoal text-sm mt-1">{card.currentState}</p>
                  </div>
                  <div>
                    <span className="text-gold text-sm font-semibold">With Simax EDW:</span>
                    <p className="text-navy text-sm font-medium mt-1">{card.withEDW}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Consequence Statement */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-8 md:p-10 border-l-4 border-gold shadow-md">
            <p className="text-charcoal text-lg leading-[1.7]">
              The cost isn't just operational inefficiency. It's <span className="text-navy font-bold">regulatory fines (₹10-50 Crore per breach)</span>, <span className="text-navy font-bold">fraud losses (1-2% of revenue)</span>, and the inability to compete with digital-first banks.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}