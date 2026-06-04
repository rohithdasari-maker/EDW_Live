import { BeakerIcon, ClockIcon, DocumentTextIcon, TruckIcon } from '@heroicons/react/24/outline';

interface ProblemCard {
  id: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  improvement: string;
}

const problemCards: ProblemCard[] = [
  {
    id: 'card_1',
    icon: BeakerIcon,
    title: 'Batch Traceability Problems',
    description: 'Difficulty tracking products across the entire supply chain from manufacturing to distribution, creating recall readiness gaps.',
    improvement: 'Complete batch lineage visibility'
  },
  {
    id: 'card_2',
    icon: ClockIcon,
    title: 'Expiry Management Issues',
    description: 'Lack of real-time visibility into expiring inventory across warehouses and distribution channels, leading to significant losses.',
    improvement: 'Real-time expiry alerts'
  },
  {
    id: 'card_3',
    icon: DocumentTextIcon,
    title: 'Regulatory Compliance Pressure',
    description: 'Difficulty generating audit reports quickly and maintaining complete documentation trails for regulatory inspections.',
    improvement: 'Instant audit-ready reports'
  },
  {
    id: 'card_4',
    icon: TruckIcon,
    title: 'Distributor Performance Visibility',
    description: 'Delayed insights into distributor sales, inventory levels, and territory performance affecting strategic decisions.',
    improvement: 'Real-time distributor analytics'
  }
];

export default function PharmaLeadershipChallengesSection() {
  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-cream px-4 sm:px-6 lg:px-8 xl:px-12 w-full md:min-h-screen md:flex md:items-center">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-navy text-2xl sm:text-3xl md:text-4xl xl:text-[3rem] leading-[1.2] font-bold mb-6">
            Does This Sound <span className="italic">Familiar?</span>
          </h2>
          <p className="text-charcoal text-lg leading-[1.7] max-w-3xl mx-auto">
            Common pharma data challenges that impact compliance, profitability, and operational efficiency.
          </p>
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
                  <IconComponent className="w-7 h-7" />
                </div>

                {/* Content */}
                <h3 className="font-serif text-navy text-2xl font-bold mb-3">
                  {card.title}
                </h3>
                <p className="text-charcoal text-base leading-[1.6] mb-4">
                  {card.description}
                </p>

                {/* Improvement Badge */}
                <div className="pt-4 border-t border-gray-200">
                  <span className="text-gold text-sm font-semibold uppercase tracking-wider">With EDW:</span>
                  <p className="text-navy text-sm font-medium mt-1">{card.improvement}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Highlighted Statement */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-navy to-navy/90 rounded-2xl p-8 md:p-10 shadow-xl text-center">
            <p className="text-white text-xl md:text-2xl leading-[1.6] font-medium">
              Poor data leads to <span className="text-gold font-bold">regulatory risk</span>, <span className="text-gold font-bold">expiry losses</span>, and <span className="text-gold font-bold">missed revenue opportunities</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}