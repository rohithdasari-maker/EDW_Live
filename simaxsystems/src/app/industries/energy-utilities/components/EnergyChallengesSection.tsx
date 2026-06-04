import { BoltIcon, ChartBarIcon, ClockIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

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
    icon: BoltIcon,
    title: 'GRID VISIBILITY GAPS',
    description: 'Can you see real-time performance across substations, feeders, and distribution networks?',
    currentState: 'Grid performance data scattered across SCADA systems, smart meter networks, and operational platforms.',
    withEDW: 'Unified grid intelligence across generation, transmission, and distribution.',
  },
  {
    id: 'card_2',
    icon: ChartBarIcon,
    title: 'SMART METER DATA OVERLOAD',
    description: 'Are you collecting millions of smart meter readings but struggling to convert them into actionable insights?',
    currentState: 'Huge data volumes with limited analytics capability.',
    withEDW: 'Centralized smart meter analytics and consumption insights.',
  },
  {
    id: 'card_3',
    icon: ClockIcon,
    title: 'OUTAGE RESPONSE DELAYS',
    description: 'Can you detect outages instantly and identify affected regions without manual intervention?',
    currentState: 'Customer complaints reveal outages first.',
    withEDW: 'Real-time outage detection and automated response intelligence.',
  },
  {
    id: 'card_4',
    icon: DocumentTextIcon,
    title: 'REGULATORY & REPORTING COMPLEXITY',
    description: 'Can you generate regulatory reports quickly for energy regulators and compliance audits?',
    currentState: 'Manual reporting and data consolidation.',
    withEDW: 'Automated regulatory dashboards and compliance reporting.',
  },
];

export default function EnergyChallengesSection() {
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
                    <span className="text-red-600 text-sm font-semibold">Most utilities:</span>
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
              The cost isn't just operational inefficiency. It is <span className="text-navy font-bold">longer outage durations</span>, <span className="text-navy font-bold">grid instability risks</span>, <span className="text-navy font-bold">revenue leakage</span>, regulatory exposure, and an inability to scale modern smart-grid infrastructure.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
