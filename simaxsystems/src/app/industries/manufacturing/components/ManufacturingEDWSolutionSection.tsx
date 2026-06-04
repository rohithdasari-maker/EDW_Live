export default function ManufacturingEDWSolutionSection() {
  const pillars = [
    {
      number: '1.',
      title: 'PRODUCTION INTELLIGENCE HUB',
      whatWeBuild: [
        'Real-time production tracking',
        'Line-level performance analytics',
        'Machine utilization monitoring',
        'Shift-level productivity analysis',
        'Production bottleneck identification',
      ],
      sourcesLabel: 'Data Sources Integrated',
      sources: [
        'Manufacturing Execution Systems (MES)',
        'ERP production modules',
        'Machine sensor / IoT data',
        'Quality control systems',
      ],
    },
    {
      number: '2.',
      title: 'PREDICTIVE MAINTENANCE ENGINE',
      whatWeBuild: [
        'Machine performance monitoring',
        'Failure prediction models',
        'Maintenance scheduling optimization',
        'Downtime root cause analysis',
        'Spare parts consumption analytics',
      ],
      sourcesLabel: 'Insights Delivered',
      sources: [
        'Predict equipment failure before breakdown',
        'Optimize maintenance schedules',
        'Reduce unplanned downtime',
      ],
    },
    {
      number: '3.',
      title: 'SUPPLY CHAIN & INVENTORY INTELLIGENCE',
      whatWeBuild: [
        'Raw material availability tracking',
        'Supplier performance analytics',
        'Inventory turnover dashboards',
        'Demand forecasting models',
        'Multi-plant supply visibility',
      ],
      sourcesLabel: 'Financial Impact',
      sources: [
        'Reduce stockouts',
        'Lower excess inventory',
        'Improve supplier negotiations',
      ],
    },
    {
      number: '4.',
      title: 'PRODUCTION COST & MARGIN ANALYTICS',
      whatWeBuild: [
        'Cost per unit tracking by plant/product',
        'Labor productivity analytics',
        'Energy consumption tracking',
        'Yield and scrap analysis',
        'Plant profitability dashboards',
      ],
      sourcesLabel: 'Insights Delivered',
      sources: [
        'Identify high-cost production lines',
        'Improve margin per product',
        'Optimize plant-level efficiency',
      ],
    },
  ];

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-navy px-4 sm:px-6 lg:px-8 xl:px-12 w-full md:min-h-screen md:flex md:items-center">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-white text-2xl sm:text-3xl md:text-4xl xl:text-[3rem] leading-[1.2] font-bold mb-6">
            Our Manufacturing-Specific <span className="italic">EDW Solution</span>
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
