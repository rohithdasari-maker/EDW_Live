import { CheckCircleIcon } from '@heroicons/react/24/outline';

interface JourneyStep {
  id: string;
  step: number;
  title: string;
  duration?: string;
  activities: string[];
}

const edwPhase: JourneyStep[] = [
  {
    id: 'step_1',
    step: 1,
    title: 'Pre-Discovery',
    duration: '~ 2 weeks',
    activities: [
      'Initial assessment of current systems and business goals',
    ]
  },
  {
    id: 'step_2',
    step: 2,
    title: 'Discovery & Architecture',
    activities: [
      'Data discovery',
      'Architecture overview',
      'High-level architecture',
      'Low-level architecture',
      'Project scope definition',
    ]
  },
  {
    id: 'step_3',
    step: 3,
    title: 'Data Integration',
    activities: [
      'Source system integration',
      'Data ingestion',
      'ETL / ELT pipelines',
    ]
  },
  {
    id: 'step_4',
    step: 4,
    title: 'Data Modeling',
    activities: [
      'Conceptual model',
      'Logical model',
      'Physical model',
    ]
  },
];

const biPhase: JourneyStep[] = [
  {
    id: 'step_5',
    step: 5,
    title: 'BI & Analytics',
    activities: [
      'Dashboards',
      'Analytics',
      'Reporting',
    ]
  },
];

function PhaseLabel({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-4 mb-8">
      <div className="h-px flex-1 bg-gold/30" />
      <span className="text-gold text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded border border-gold/30 bg-gold/10 whitespace-nowrap">
        {label}
      </span>
      <div className="h-px flex-1 bg-gold/30" />
    </div>
  );
}

function StepCard({ step, index, total }: { step: JourneyStep; index: number; total: number }) {
  return (
    <div className="relative">
      {index < total - 1 && (
        <div className="absolute left-8 top-20 w-0.5 h-full bg-gold/30" />
      )}
      <div className="flex gap-6">
        <div className="flex-shrink-0">
          <div className="w-16 h-16 rounded-full bg-gold border-4 border-navy flex items-center justify-center relative z-10">
            <span className="text-navy text-2xl font-bold">{step.step}</span>
          </div>
        </div>
        <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-gold/30 transition-all">
          <div className="flex items-start justify-between mb-4">
            <h3 className="font-serif text-white text-2xl font-bold">{step.title}</h3>
            {step.duration && (
              <span className="bg-gold/20 text-gold text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded">
                {step.duration}
              </span>
            )}
          </div>
          <ul className="space-y-3">
            {step.activities.map((activity, i) => (
              <li key={i} className="flex items-start text-white/80 text-base leading-[1.6]">
                <CheckCircleIcon className="w-5 h-5 text-gold mr-3 flex-shrink-0 mt-0.5" />
                <span>{activity}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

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

        {/* EDW Phase */}
        <PhaseLabel label="EDW Phase" />
        <div className="space-y-8 mb-14">
          {edwPhase.map((step, index) => (
            <StepCard key={step.id} step={step} index={index} total={edwPhase.length} />
          ))}
        </div>

        {/* BI & Analytics Phase */}
        <PhaseLabel label="BI & Analytics Phase" />
        <div className="space-y-8">
          {biPhase.map((step, index) => (
            <StepCard key={step.id} step={step} index={index} total={biPhase.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
