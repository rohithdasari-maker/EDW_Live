import { SignalIcon, ArrowTrendingDownIcon, CurrencyDollarIcon, ChartBarIcon } from '@heroicons/react/24/outline';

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
    icon: SignalIcon,
    title: 'NETWORK PERFORMANCE BLIND SPOTS',
    description: 'Can you see real-time network performance across all towers, regions, and infrastructure assets?',
    currentState: 'Network data scattered across multiple monitoring platforms and operational systems.',
    withEDW: 'Unified network intelligence across the entire telecom infrastructure.',
  },
  {
    id: 'card_2',
    icon: ArrowTrendingDownIcon,
    title: 'SUBSCRIBER CHURN UNCERTAINTY',
    description: 'Can you identify which customers are likely to churn before they leave?',
    currentState: 'Churn insights appear weeks after revenue loss.',
    withEDW: 'Predictive churn models and real-time subscriber behavior analytics.',
  },
  {
    id: 'card_3',
    icon: CurrencyDollarIcon,
    title: 'REVENUE LEAKAGE & BILLING ERRORS',
    description: 'Are billing systems accurately capturing all usage and services across the network?',
    currentState: 'Revenue leakage due to billing mismatches and system fragmentation.',
    withEDW: 'Unified usage analytics and revenue assurance dashboards.',
  },
  {
    id: 'card_4',
    icon: ChartBarIcon,
    title: 'CAPEX & NETWORK INVESTMENT GUESSWORK',
    description: 'Which regions require network expansion? Which towers generate the highest ROI?',
    currentState: 'Periodic infrastructure reports with delayed insights.',
    withEDW: 'Real-time infrastructure performance and investment analytics.',
  },
];

export default function TelecomChallengesSection() {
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
                    <span className="text-red-600 text-sm font-semibold">Most telecom operators:</span>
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
              The cost isn't just operational inefficiency. It is <span className="text-navy font-bold">subscriber churn</span>, <span className="text-navy font-bold">network underperformance</span>, <span className="text-navy font-bold">revenue leakage</span>, and delayed infrastructure investment decisions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
