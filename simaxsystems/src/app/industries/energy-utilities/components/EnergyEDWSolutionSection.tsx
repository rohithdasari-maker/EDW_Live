export default function EnergyEDWSolutionSection() {
  const pillars = [
    {
      number: '1.',
      title: 'SMART GRID INTELLIGENCE HUB',
      whatWeBuild: [
        'Real-time grid monitoring',
        'Substation and feeder performance analytics',
        'Energy generation and distribution dashboards',
        'Grid load balancing analytics',
        'Power flow monitoring',
      ],
      sourcesLabel: 'Data Sources Integrated',
      sources: [
        'SCADA systems',
        'Smart meter networks (AMI)',
        'Substation monitoring systems',
        'Energy management systems (EMS)',
        'Operational grid sensors',
      ],
    },
    {
      number: '2.',
      title: 'SMART METER & CONSUMPTION ANALYTICS',
      whatWeBuild: [
        'Customer energy consumption dashboards',
        'Demand forecasting models',
        'Load pattern analytics',
        'Peak demand analysis',
        'Energy theft detection',
      ],
      sourcesLabel: 'Insights Delivered',
      sources: [
        'Optimize energy distribution',
        'Improve demand forecasting',
        'Detect abnormal consumption patterns',
      ],
    },
    {
      number: '3.',
      title: 'OUTAGE MANAGEMENT & GRID RELIABILITY',
      whatWeBuild: [
        'Real-time outage detection',
        'Outage impact analysis',
        'Grid failure prediction models',
        'Maintenance scheduling optimization',
        'Network reliability dashboards',
      ],
      sourcesLabel: 'Financial Impact',
      sources: [
        'Reduce outage response times',
        'Improve grid reliability',
        'Optimize maintenance planning',
      ],
    },
    {
      number: '4.',
      title: 'REGULATORY COMPLIANCE & REVENUE ANALYTICS',
      whatWeBuild: [
        'Energy regulatory reporting dashboards',
        'Revenue and billing analytics',
        'Energy loss tracking',
        'Compliance monitoring systems',
        'Audit-ready data governance',
      ],
      sourcesLabel: 'Insights Delivered',
      sources: [
        'Improve billing accuracy',
        'Ensure regulatory compliance',
        'Monitor operational KPIs',
      ],
    },
  ];

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-navy px-4 sm:px-6 lg:px-8 xl:px-12 w-full md:min-h-screen md:flex md:items-center">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-white text-2xl sm:text-3xl md:text-4xl xl:text-[3rem] leading-[1.2] font-bold mb-6">
            Our Energy & Utilities-Specific <span className="italic">EDW Solution</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {pillars?.map((pillar, index) => (
            <div key={index} className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-gold/50 transition-all duration-300">
              <h3 className="font-serif text-gold text-2xl font-bold mb-6">{pillar?.number} {pillar?.title}</h3>
              <div className="mb-6">
                <h4 className="text-white font-bold text-lg mb-3">What We Build:</h4>
                <ul className="space-y-2 text-white/80 text-base">
                  {pillar?.whatWeBuild?.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-gold mr-2">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold text-lg mb-3">{pillar?.sourcesLabel}:</h4>
                <ul className="space-y-1.5 text-white/70 text-sm">
                  {pillar?.sources?.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-gold mr-2">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
