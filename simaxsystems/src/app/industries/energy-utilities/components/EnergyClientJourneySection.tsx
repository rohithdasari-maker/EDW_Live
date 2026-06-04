export default function EnergyClientJourneySection() {
  const phases = [
    {
      phase: 'Phase 01',
      title: 'Energy Data Assessment',
      duration: '3–4 weeks',
      deliverable: 'Utility Data Architecture Blueprint',
      activities: [
        'Audit SCADA, smart meter, and operational systems',
        'Interview grid operations and regulatory teams',
        'Map energy production and distribution data flows',
        'Identify critical grid and operational KPIs',
      ],
    },
    {
      phase: 'Phase 02',
      title: 'Architecture',
      duration: '4 weeks',
      deliverable: 'Scalable Utility Data Architecture',
      activities: [
        'Design smart grid data models',
        'Plan telemetry and meter data ingestion pipelines',
        'Configure compliance and security controls',
        'Define analytics hierarchy for grid operations',
      ],
    },
    {
      phase: 'Phase 03',
      title: 'Build',
      duration: '12–16 weeks',
      deliverable: 'Production Utility EDW Platform',
      activities: [
        'Integrate SCADA and smart meter systems',
        'Connect billing and operational systems',
        'Build demand forecasting analytics',
        'Implement grid performance dashboards',
      ],
    },
    {
      phase: 'Phase 04',
      title: 'Dashboards',
      duration: '6–8 weeks',
      deliverable: 'Role-Based Energy Intelligence',
      activities: [
        'Executive energy dashboards',
        'Grid operations dashboards',
        'Customer consumption analytics dashboards',
      ],
    },
    {
      phase: 'Phase 05',
      title: 'Training & Support',
      duration: 'Ongoing',
      deliverable: 'Adopted Energy Analytics Platform',
      activities: [
        'Operations team training',
        'Documentation and workflows',
        'Continuous optimization',
        '24/7 technical support',
      ],
    },
  ];

  return (
    <section className="py-24 bg-navy px-4 sm:px-6 lg:px-8 xl:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-white text-2xl sm:text-3xl md:text-4xl xl:text-[3rem] leading-[1.2] font-bold mb-4">
            How We Implement EDW for <span className="italic text-gold">Energy & Utility Companies</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">A structured, proven process from assessment to full adoption.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {phases?.map((phase, index) => (
            <div key={index} className="flex flex-col">
              <div className="mb-4 flex items-center gap-3">
                <span className="text-gold/80 text-xs font-semibold tracking-[0.15em] uppercase">{phase?.phase}</span>
                {index < phases?.length - 1 && (
                  <div className="hidden lg:block flex-1 h-px bg-gold/20"></div>
                )}
              </div>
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
