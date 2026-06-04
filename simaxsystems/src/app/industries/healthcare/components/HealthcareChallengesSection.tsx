import { HeartIcon, ClockIcon, DocumentTextIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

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
    icon: HeartIcon,
    title: 'PATIENT DATA FRAGMENTATION',
    description: 'Can your doctors see a complete patient history across admissions, labs, imaging, and prescriptions in one place?',
    currentState: 'Patient data scattered across EHR, LIS, PACS, billing, and departmental systems.',
    withEDW: 'Unified patient 360 view across the entire care journey.',
  },
  {
    id: 'card_2',
    icon: ClockIcon,
    title: 'CLINICAL DECISION DELAYS',
    description: 'Do clinicians receive critical patient insights instantly—or hours later through reports?',
    currentState: 'Delayed reports and fragmented dashboards.',
    withEDW: 'Real-time clinical dashboards supporting faster, data-driven decisions.',
  },
  {
    id: 'card_3',
    icon: DocumentTextIcon,
    title: 'REGULATORY & COMPLIANCE PRESSURE',
    description: 'Can you quickly generate compliance reports for NABH, HIPAA, or government audits?',
    currentState: 'Manual data extraction from multiple systems.',
    withEDW: 'Automated compliance dashboards and audit-ready reporting.',
  },
  {
    id: 'card_4',
    icon: CurrencyDollarIcon,
    title: 'HOSPITAL COST & RESOURCE BLIND SPOTS',
    description: 'Which departments are profitable? Which services lose money? Which beds and resources are underutilized?',
    currentState: 'Monthly finance reports with lagging indicators.',
    withEDW: 'Real-time hospital operational intelligence.',
  },
];

export default function HealthcareChallengesSection() {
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
                    <span className="text-red-600 text-sm font-semibold">Most hospitals:</span>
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
              The cost isn't just operational inefficiency. It is <span className="text-navy font-bold">delayed patient care</span>, <span className="text-navy font-bold">rising hospital operating costs</span>, <span className="text-navy font-bold">regulatory risk</span>, and the inability to scale modern data-driven healthcare.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
