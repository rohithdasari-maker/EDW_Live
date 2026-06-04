import { MagnifyingGlassIcon, ClockIcon, ArrowsRightLeftIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

interface ProblemCard {
  id: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  currentLabel: string;
  currentState: string;
  withEDW: string;
}

const problemCards: ProblemCard[] = [
  {
    id: 'card_1',
    icon: MagnifyingGlassIcon,
    title: 'FRAGMENTED RESEARCH DATA SOURCES',
    description: 'Can your organization unify survey data, behavioral data, and external datasets into a single research view?',
    currentLabel: 'Most organizations:',
    currentState: 'Multiple survey platforms, analytics tools, and third-party data sources.',
    withEDW: 'Unified research data across all sources and platforms.',
  },
  {
    id: 'card_2',
    icon: ClockIcon,
    title: 'SLOW INSIGHT GENERATION',
    description: 'How quickly can your analysts turn raw research data into actionable insights?',
    currentLabel: 'Current state:',
    currentState: 'Data preparation consumes significant analyst time.',
    withEDW: 'Automated data pipelines accelerate insight generation.',
  },
  {
    id: 'card_3',
    icon: ArrowsRightLeftIcon,
    title: 'LIMITED CROSS-STUDY ANALYTICS',
    description: 'Can you compare insights across multiple research studies and datasets?',
    currentLabel: 'Without EDW:',
    currentState: 'Historical research insights remain isolated across projects.',
    withEDW: 'Cross-study analytics for deeper trend discovery.',
  },
  {
    id: 'card_4',
    icon: DocumentTextIcon,
    title: 'CLIENT REPORTING COMPLEXITY',
    description: 'Are your research reports and client dashboards generated efficiently?',
    currentLabel: 'Current visibility:',
    currentState: 'Reports require manual consolidation and analysis.',
    withEDW: 'Automated reporting and real-time research dashboards.',
  },
];

export default function MarketResearchChallengesSection() {
  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-cream px-4 sm:px-6 lg:px-8 xl:px-12 w-full md:min-h-screen md:flex md:items-center">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-navy text-2xl sm:text-3xl md:text-4xl xl:text-[3rem] leading-[1.2] font-bold mb-6">
            Does This Sound <span className="italic">Familiar?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {problemCards.map((card) => {
            const IconComponent = card.icon;
            return (
              <div key={card.id} className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-lg hover:border-gold transition-all duration-300">
                <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center text-gold mb-6">
                  <IconComponent className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-navy text-xl font-bold mb-3">{card.title}</h3>
                <p className="text-charcoal text-base leading-[1.6] mb-4">{card.description}</p>
                <div className="pt-4 border-t border-gray-200 space-y-2">
                  <div>
                    <span className="text-red-600 text-sm font-semibold">{card.currentLabel}</span>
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

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-8 md:p-10 border-l-4 border-gold shadow-md">
            <p className="text-charcoal text-lg leading-[1.7]">
              The cost isn't just inefficiency. It is <span className="text-navy font-bold">delayed insights</span>, <span className="text-navy font-bold">underutilized research data</span>, <span className="text-navy font-bold">slower client reporting</span>, and missed opportunities to uncover meaningful market trends.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
