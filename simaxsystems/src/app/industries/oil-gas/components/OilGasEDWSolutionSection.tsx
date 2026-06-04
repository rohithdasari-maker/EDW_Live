export default function OilGasEDWSolutionSection() {
  const pillars = [
    {
      number: '1.',
      title: 'PRODUCTION INTELLIGENCE HUB',
      whatWeBuild: [
        'Real-time production monitoring',
        'Well-level performance analytics',
        'Production forecasting models',
        'Asset utilization dashboards',
        'Production variance tracking',
      ],
      sourcesLabel: 'Data Sources Integrated',
      sources: [
        'SCADA and telemetry systems',
        'Drilling monitoring systems',
        'Production management systems',
        'Reservoir simulation tools',
        'ERP and financial systems',
      ],
    },
    {
      number: '2.',
      title: 'PREDICTIVE EQUIPMENT MAINTENANCE',
      whatWeBuild: [
        'Equipment health monitoring',
        'Sensor-based predictive analytics',
        'Failure prediction models',
        'Maintenance scheduling optimization',
        'Asset lifecycle analytics',
      ],
      sourcesLabel: 'Insights Delivered',
      sources: [
        'Predict equipment failure early',
        'Reduce downtime across rigs and platforms',
        'Optimize maintenance planning',
      ],
    },
    {
      number: '3.',
      title: 'ENERGY SUPPLY CHAIN & LOGISTICS ANALYTICS',
      whatWeBuild: [
        'Pipeline and transport analytics',
        'Storage inventory tracking',
        'Refinery feedstock monitoring',
        'Shipping and distribution analytics',
        'Demand and supply forecasting',
      ],
      sourcesLabel: 'Financial Impact',
      sources: [
        'Reduce transport inefficiencies',
        'Improve refinery planning',
        'Optimize storage and distribution costs',
      ],
    },
    {
      number: '4.',
      title: 'COST, SAFETY & COMPLIANCE ANALYTICS',
      whatWeBuild: [
        'Cost per barrel analytics',
        'Operational expenditure dashboards',
        'Safety incident tracking',
        'Environmental compliance reporting',
        'Regulatory audit dashboards',
      ],
      sourcesLabel: 'Insights Delivered',
      sources: [
        'Improve asset profitability',
        'Reduce safety risks',
        'Ensure compliance with regulatory bodies',
      ],
    },
  ];

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-navy px-4 sm:px-6 lg:px-8 xl:px-12 w-full md:min-h-screen md:flex md:items-center">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-white text-2xl sm:text-3xl md:text-4xl xl:text-[3rem] leading-[1.2] font-bold mb-6">
            Our Oil & Gas-Specific <span className="italic">EDW Solution</span>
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
