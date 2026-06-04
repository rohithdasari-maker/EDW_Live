import { AcademicCapIcon, ChartBarIcon, BookOpenIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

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
    icon: AcademicCapIcon,
    title: 'FRAGMENTED STUDENT DATA',
    description: 'Can you see a complete picture of each student across admissions, academics, and outcomes?',
    currentLabel: 'Most institutions:',
    currentState: 'Separate systems for admissions, student management, learning platforms, and finance.',
    withEDW: 'Unified student intelligence across the entire academic lifecycle.',
  },
  {
    id: 'card_2',
    icon: ChartBarIcon,
    title: 'LIMITED ACADEMIC PERFORMANCE INSIGHTS',
    description: 'Can academic leaders measure learning outcomes and institutional performance in real time?',
    currentLabel: 'Current state:',
    currentState: 'Performance insights depend on periodic academic reports.',
    withEDW: 'Real-time academic analytics and institutional dashboards.',
  },
  {
    id: 'card_3',
    icon: BookOpenIcon,
    title: 'LEARNING PLATFORM DATA SILOS',
    description: 'Are learning management systems generating insights that truly improve student outcomes?',
    currentLabel: 'Without EDW:',
    currentState: 'Learning data remains trapped inside LMS platforms.',
    withEDW: 'Unified learning analytics across programs and courses.',
  },
  {
    id: 'card_4',
    icon: CurrencyDollarIcon,
    title: 'FINANCIAL & OPERATIONAL VISIBILITY GAPS',
    description: 'Do you have full visibility into institutional finances, resource utilization, and program profitability?',
    currentLabel: 'Current visibility:',
    currentState: 'Financial and operational insights are scattered across departments.',
    withEDW: 'Unified institutional performance analytics.',
  },
];

export default function EducationChallengesSection() {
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
              The cost isn't just inefficiency. It is <span className="text-navy font-bold">delayed decision-making</span>, <span className="text-navy font-bold">reduced student success insights</span>, <span className="text-navy font-bold">inefficient resource allocation</span>, and missed opportunities to improve academic outcomes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
