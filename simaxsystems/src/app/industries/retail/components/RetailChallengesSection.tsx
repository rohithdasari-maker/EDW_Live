import { BuildingStorefrontIcon, CurrencyDollarIcon, TruckIcon, UsersIcon } from '@heroicons/react/24/outline';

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
    icon: BuildingStorefrontIcon,
    title: 'MULTI-LOCATION INVENTORY BLINDNESS',
    description: 'Can you see real-time stock levels across all 150 stores—right now? Which stores are overstocked? Which are about to stockout?',
    currentState: 'Check store by store, manually.',
    withEDW: 'Single dashboard, live updates.'
  },
  {
    id: 'card_2',
    icon: CurrencyDollarIcon,
    title: 'SAME-STORE SALES COMPARISON NIGHTMARE',
    description: 'Which stores improved month-over-month? Which territories are underperforming? Which products drive the most margin?',
    currentState: 'Week-old Excel reports, manual consolidation.',
    withEDW: 'Daily automated insights, drill-down by store/SKU.'
  },
  {
    id: 'card_3',
    icon: TruckIcon,
    title: 'SUPPLY CHAIN DISCONNECT',
    description: 'Can you trace a product from warehouse to specific store sale—and back to supplier performance?',
    currentState: 'Fragmented systems, no end-to-end visibility.',
    withEDW: 'Complete supply-to-sale lineage in seconds.'
  },
  {
    id: 'card_4',
    icon: UsersIcon,
    title: 'CUSTOMER BEHAVIOR BLIND SPOTS',
    description: 'Which customer segments drive the most revenue? What\'s the repeat purchase rate? Which promotions actually worked?',
    currentState: 'Gut feel, anecdotal reports.',
    withEDW: 'Segmented analytics, behavioral insights.'
  }
];

export default function RetailChallengesSection() {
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
                    <span className="text-red-600 text-sm font-semibold">Most retailers:</span>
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
              The cost isn't just lost sales. It's <span className="text-navy font-bold">excess inventory (8-15% of revenue tied up)</span>, <span className="text-navy font-bold">markdowns (5-10% margin erosion)</span>, and the inability to compete with data-driven chains.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}