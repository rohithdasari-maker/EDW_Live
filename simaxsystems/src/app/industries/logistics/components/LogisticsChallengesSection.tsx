import { TruckIcon, CubeIcon, CurrencyDollarIcon, ClockIcon } from '@heroicons/react/24/outline';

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
    icon: TruckIcon,
    title: 'SHIPMENT VISIBILITY BLACK HOLE',
    description: 'Can you see real-time location of all 500 trucks? Which shipments are delayed? Which routes are underperforming?',
    currentState: 'Call drivers, check manually, lag hours/days.',
    withEDW: 'Live GPS tracking, unified dashboard, instant alerts.'
  },
  {
    id: 'card_2',
    icon: CubeIcon,
    title: 'WAREHOUSE EFFICIENCY GUESSWORK',
    description: 'What\'s your actual warehouse utilization? Which SKUs slow down picking? Which locations have capacity constraints?',
    currentState: 'Manual audits, quarterly reviews, reactive.',
    withEDW: 'Real-time WMS analytics, proactive optimization.'
  },
  {
    id: 'card_3',
    icon: CurrencyDollarIcon,
    title: 'FREIGHT COST MYSTERY',
    description: 'Are you paying optimal rates? Which lanes are most profitable? Where are hidden costs (detention, demurrage, fuel surcharges)?',
    currentState: 'Invoices in Excel, limited visibility, overpaying.',
    withEDW: 'Cost per shipment analytics, margin by lane/customer.'
  },
  {
    id: 'card_4',
    icon: ClockIcon,
    title: 'ON-TIME DELIVERY BLIND SPOTS',
    description: 'What\'s your true OTIF (On-Time In-Full) rate by customer? Which drivers/routes excel? Which have chronic delays?',
    currentState: 'Anecdotal, complaint-driven, lagging.',
    withEDW: 'Automated OTIF tracking, root cause analysis.'
  }
];

export default function LogisticsChallengesSection() {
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
                    <span className="text-red-600 text-sm font-semibold">Most logistics firms:</span>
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
              The cost isn't just operational inefficiency. It's <span className="text-navy font-bold">lost customers (5-10% churn from poor OTIF)</span>, <span className="text-navy font-bold">excess freight costs (8-12% overspend)</span>, and the inability to scale profitably.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}