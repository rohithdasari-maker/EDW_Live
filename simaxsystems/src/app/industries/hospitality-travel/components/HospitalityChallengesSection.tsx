import { BuildingOffice2Icon, ChartBarIcon, UserCircleIcon, EyeIcon } from '@heroicons/react/24/outline';

interface ProblemCard {
  id: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  currentState: string;
  withEDW: string;
  currentLabel: string;
}

const problemCards: ProblemCard[] = [
  {
    id: 'card_1',
    icon: BuildingOffice2Icon,
    title: 'FRAGMENTED BOOKING & PROPERTY DATA',
    description: 'Can you see real-time occupancy and revenue across all properties and channels?',
    currentLabel: 'Most hospitality groups:',
    currentState: 'Multiple systems across hotels, travel portals, and booking engines.',
    withEDW: 'Unified booking intelligence across properties and channels.',
  },
  {
    id: 'card_2',
    icon: ChartBarIcon,
    title: 'LIMITED REVENUE MANAGEMENT INSIGHTS',
    description: 'Are you optimizing pricing and occupancy based on real demand patterns?',
    currentLabel: 'Current state:',
    currentState: 'Revenue managers rely on delayed reports.',
    withEDW: 'Real-time demand and pricing analytics.',
  },
  {
    id: 'card_3',
    icon: UserCircleIcon,
    title: 'INCOMPLETE GUEST VIEW',
    description: 'Do you truly understand guest behavior across multiple stays, channels, and services?',
    currentLabel: 'Without EDW:',
    currentState: 'Guest information is fragmented across CRM, booking platforms, and loyalty systems.',
    withEDW: '360-degree guest intelligence.',
  },
  {
    id: 'card_4',
    icon: EyeIcon,
    title: 'OPERATIONS VISIBILITY GAPS',
    description: 'Can you instantly identify operational inefficiencies across locations?',
    currentLabel: 'Current visibility:',
    currentState: 'Operational insights come from manual reporting.',
    withEDW: 'Live operational intelligence across properties and services.',
  },
];

export default function HospitalityChallengesSection() {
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
              The cost isn't just operational inefficiency. It is <span className="text-navy font-bold">lost revenue from poor pricing decisions</span>, <span className="text-navy font-bold">inconsistent guest experiences</span>, and missed opportunities to increase customer lifetime value.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
