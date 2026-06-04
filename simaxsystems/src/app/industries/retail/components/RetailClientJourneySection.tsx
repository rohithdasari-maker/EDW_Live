export default function RetailClientJourneySection() {
  const phases = [
    {
      phase: 'Phase 01',
      title: 'Retail Assessment',
      duration: '2–3 weeks',
      deliverable: 'EDW Blueprint',
      activities: [
        'Audit POS, inventory & loyalty systems',
        'Stakeholder interviews',
        'Map customer journey & KPIs',
      ],
    },
    {
      phase: 'Phase 02',
      title: 'Architecture',
      duration: '3 weeks',
      deliverable: 'Retail Architecture',
      activities: [
        'Design multi-store data model',
        'Plan real-time POS integration',
        'Define reporting hierarchies',
      ],
    },
    {
      phase: 'Phase 03',
      title: 'Build',
      duration: '10–14 weeks',
      deliverable: 'Production EDW',
      activities: [
        'Integrate all POS systems',
        'Connect supply chain feeds',
        'Build customer analytics engine',
      ],
    },
    {
      phase: 'Phase 04',
      title: 'Dashboards',
      duration: '4–6 weeks',
      deliverable: 'Role-Based Analytics',
      activities: [
        'CEO/CFO executive dashboard',
        'Store operations dashboard',
        'Marketing & merchandising views',
      ],
    },
    {
      phase: 'Phase 05',
      title: 'Training & Support',
      duration: 'Ongoing',
      deliverable: 'Continuous Improvement',
      activities: [
        'HQ + store manager training',
        'Documentation & playbooks',
        '24/7 technical support',
      ],
    },
  ];

  return (
    <section className="py-24 bg-navy px-4 sm:px-6 lg:px-8 xl:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-white text-2xl sm:text-3xl md:text-4xl xl:text-[3rem] leading-[1.2] font-bold mb-4">
            How We Implement EDW for <span className="italic text-gold">Retail Chains</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            A structured, proven process from assessment to full adoption.
          </p>
        </div>

        {/* Horizontal Phase Cards — no number circles, no connecting line */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {phases?.map((phase, index) => (
            <div key={index} className="flex flex-col">
              {/* Minimal phase label */}
              <div className="mb-4 flex items-center gap-3">
                <span className="text-gold/80 text-xs font-semibold tracking-[0.15em] uppercase">{phase?.phase}</span>
                {index < phases?.length - 1 && (
                  <div className="hidden lg:block flex-1 h-px bg-gold/20"></div>
                )}
              </div>

              {/* Card */}
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 hover:border-gold/30 rounded-xl p-5 flex flex-col flex-1 transition-all duration-300">
                <div className="mb-3">
                  <h3 className="font-serif text-gold text-base font-bold leading-tight mb-1">{phase?.title}</h3>
                  <span className="text-white/40 text-xs">{phase?.duration}</span>
                </div>

                <ul className="space-y-1.5 mb-4 flex-1">
                  {phase?.activities?.map((activity, idx) => (
                    <li key={idx} className="text-white/70 text-xs flex items-start gap-1.5 text-left">
                      <span className="text-gold mt-0.5 flex-shrink-0">✓</span>
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-white/10">
                  <p className="text-white/40 text-[10px] uppercase tracking-wider mb-0.5">Deliverable</p>
                  <p className="text-white text-xs font-semibold">{phase?.deliverable}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}