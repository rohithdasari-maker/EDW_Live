import { CpuChipIcon, ServerIcon, UsersIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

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
    icon: CpuChipIcon,
    title: 'FRAGMENTED PRODUCT DATA',
    description: 'Can you see a unified view of product usage, customer behavior, and platform performance?',
    currentLabel: 'Many tech companies:',
    currentState: 'Product data stored across analytics tools, databases, and monitoring platforms.',
    withEDW: 'Unified product analytics across all platforms and systems.',
  },
  {
    id: 'card_2',
    icon: ServerIcon,
    title: 'PLATFORM PERFORMANCE VISIBILITY GAPS',
    description: 'Can engineering leaders monitor performance across distributed infrastructure in real time?',
    currentLabel: 'Current state:',
    currentState: 'Operational metrics are scattered across monitoring systems.',
    withEDW: 'Centralized platform performance analytics.',
  },
  {
    id: 'card_3',
    icon: UsersIcon,
    title: 'LIMITED CUSTOMER & USAGE INSIGHTS',
    description: 'Do product teams truly understand how users interact with your technology platforms?',
    currentLabel: 'Without EDW:',
    currentState: 'Usage insights are fragmented across product analytics tools.',
    withEDW: 'Unified customer and product usage intelligence.',
  },
  {
    id: 'card_4',
    icon: CurrencyDollarIcon,
    title: 'REVENUE & PRODUCT PROFITABILITY BLIND SPOTS',
    description: 'Which products or features drive revenue growth and which ones create operational costs?',
    currentLabel: 'Current visibility:',
    currentState: 'Product profitability insights are delayed or incomplete.',
    withEDW: 'Real-time product and revenue analytics.',
  },
];

export default function TechnologyChallengesSection() {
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
              The cost isn't just inefficiency. It is <span className="text-navy font-bold">slower product innovation</span>, <span className="text-navy font-bold">limited user insights</span>, <span className="text-navy font-bold">operational blind spots</span>, and missed opportunities to scale technology platforms effectively.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
