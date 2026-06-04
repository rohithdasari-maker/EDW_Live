import { CheckCircleIcon } from '@heroicons/react/24/outline';

interface JourneyStep {
  id: string;
  step: number;
  title: string;
  duration: string;
  activities: string[];
}

const journeySteps: JourneyStep[] = [
  {
    id: 'step_1',
    step: 1,
    title: 'Pharma Assessment',
    duration: '2-4 weeks',
    activities: [
      'Complete system audit (ERP, WMS, CRM, legacy systems)',
      'Stakeholder interviews across departments',
      'Current reporting and compliance process analysis',
      'Data quality and integration gap assessment'
    ]
  },
  {
    id: 'step_2',
    step: 2,
    title: 'Architecture Planning',
    duration: '3-4 weeks',
    activities: [
      'Batch traceability data model design',
      'Compliance and audit trail architecture',
      'Technology platform selection and sizing',
      'Security and access control framework'
    ]
  },
  {
    id: 'step_3',
    step: 3,
    title: 'Building Integrations',
    duration: '8-12 weeks',
    activities: [
      'Core data warehouse infrastructure setup',
      'ETL pipeline development for all source systems',
      'Batch traceability and compliance modules',
      'Data quality validation and testing'
    ]
  },
  {
    id: 'step_4',
    step: 4,
    title: 'Dashboard Development',
    duration: '6-8 weeks',
    activities: [
      'Executive leadership dashboards',
      'Supply chain and operations analytics',
      'Regulatory and quality compliance reports',
      'User acceptance testing and refinement'
    ]
  },
  {
    id: 'step_5',
    step: 5,
    title: 'Validation & Training',
    duration: '4-6 weeks',
    activities: [
      'System validation and compliance verification',
      'User training across all stakeholder groups',
      'Documentation and standard operating procedures',
      'Go-live support and ongoing optimization'
    ]
  }
];

export default function PharmaClientJourneySection() {
  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-navy px-4 sm:px-6 lg:px-8 xl:px-12 w-full">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-white text-2xl sm:text-3xl md:text-4xl xl:text-[3rem] leading-[1.2] font-bold mb-6">
            How We Implement EDW for <span className="italic">Pharma Companies</span>
          </h2>
          <p className="text-white/80 text-lg leading-[1.7] max-w-3xl mx-auto">
            A structured, transparent implementation journey from assessment to production.
          </p>
        </div>

        {/* Timeline Steps */}
        <div className="space-y-8">
          {journeySteps.map((step, index) => (
            <div key={step.id} className="relative">
              {/* Connecting Line */}
              {index < journeySteps.length - 1 && (
                <div className="absolute left-8 top-20 w-0.5 h-full bg-gold/30"></div>
              )}

              <div className="flex gap-6">
                {/* Step Number Circle */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-gold border-4 border-navy flex items-center justify-center relative z-10">
                    <span className="text-navy text-2xl font-bold">{step.step}</span>
                  </div>
                </div>

                {/* Step Content */}
                <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-gold/30 transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="font-serif text-white text-2xl font-bold">{step.title}</h3>
                    <span className="bg-gold/20 text-gold text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded">
                      {step.duration}
                    </span>
                  </div>

                  <ul className="space-y-3">
                    {step.activities.map((activity, actIndex) => (
                      <li key={actIndex} className="flex items-start text-white/80 text-base leading-[1.6]">
                        <CheckCircleIcon className="w-5 h-5 text-gold mr-3 flex-shrink-0 mt-0.5" />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Timeline Summary */}
        <div className="mt-12 text-center">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <p className="text-white text-lg leading-[1.7]">
              <span className="text-gold font-bold">Total Timeline:</span> 6-9 months from assessment to full production deployment
            </p>
            <p className="text-white/70 text-sm mt-2">
              Timeline varies based on system complexity, data volume, and organizational readiness.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}