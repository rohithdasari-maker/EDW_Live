import { TruckIcon, MapPinIcon, FireIcon, ChartBarIcon } from '@heroicons/react/24/outline';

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
    icon: TruckIcon,
    title: 'FRAGMENTED FLEET DATA',
    description: 'Can you see real-time performance and utilization across your entire fleet?',
    currentLabel: 'Many transportation organizations:',
    currentState: 'Separate systems for fleet management, maintenance, routing, and fuel tracking.',
    withEDW: 'Unified fleet intelligence across vehicles, routes, and regions.',
  },
  {
    id: 'card_2',
    icon: MapPinIcon,
    title: 'LIMITED ROUTE OPTIMIZATION INSIGHTS',
    description: 'Are your routes optimized for cost, efficiency, and delivery speed?',
    currentLabel: 'Current state:',
    currentState: 'Route optimization decisions rely on periodic analysis.',
    withEDW: 'Real-time route performance and logistics analytics.',
  },
  {
    id: 'card_3',
    icon: FireIcon,
    title: 'OPERATING COST VISIBILITY GAPS',
    description: 'Do you know exactly where fuel, maintenance, and operational costs are rising?',
    currentLabel: 'Without EDW:',
    currentState: 'Cost analysis is scattered across multiple operational systems.',
    withEDW: 'Complete cost visibility across transportation operations.',
  },
  {
    id: 'card_4',
    icon: ChartBarIcon,
    title: 'SERVICE PERFORMANCE BLIND SPOTS',
    description: 'Can you measure delivery performance and operational efficiency across regions?',
    currentLabel: 'Current visibility:',
    currentState: 'Manual reports delay operational decision-making.',
    withEDW: 'Real-time service performance monitoring.',
  },
];

export default function TransportationChallengesSection() {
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
              The cost isn't just inefficiency. It is <span className="text-navy font-bold">rising fuel expenses</span>, <span className="text-navy font-bold">delayed deliveries</span>, <span className="text-navy font-bold">underutilized fleets</span>, and lost revenue from operational blind spots.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
