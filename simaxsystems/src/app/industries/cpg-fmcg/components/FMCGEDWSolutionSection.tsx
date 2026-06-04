export default function FMCGEDWSolutionSection() {
  const pillars = [
    {
      number: '1.',
      title: 'SALES & DISTRIBUTION INTELLIGENCE HUB',
      whatWeBuild: [
        'Distributor sales tracking',
        'Regional sales performance analytics',
        'SKU-level sales monitoring',
        'Retail channel analytics',
        'Sales team productivity dashboards',
      ],
      sourcesLabel: 'Data Sources Integrated',
      sources: [
        'ERP sales systems',
        'Distributor management systems (DMS)',
        'Retail POS data',
        'Field sales apps',
        'CRM platforms',
      ],
    },
    {
      number: '2.',
      title: 'DEMAND FORECASTING & MARKET ANALYTICS',
      whatWeBuild: [
        'Demand forecasting models',
        'Seasonal sales pattern analysis',
        'Regional demand prediction',
        'Market share analytics',
        'Product performance insights',
      ],
      sourcesLabel: 'Insights Delivered',
      sources: [
        'Improve production planning',
        'Reduce stockouts and excess inventory',
        'Identify emerging market trends',
      ],
    },
    {
      number: '3.',
      title: 'TRADE PROMOTION & MARKETING ANALYTICS',
      whatWeBuild: [
        'Promotion performance dashboards',
        'Campaign ROI analytics',
        'Pricing elasticity analysis',
        'Retail activation tracking',
        'Marketing spend optimization',
      ],
      sourcesLabel: 'Financial Impact',
      sources: [
        'Improve promotion ROI',
        'Optimize marketing spend',
        'Increase sales conversion',
      ],
    },
    {
      number: '4.',
      title: 'SUPPLY CHAIN & INVENTORY INTELLIGENCE',
      whatWeBuild: [
        'Warehouse inventory tracking',
        'Distribution logistics analytics',
        'Stock aging analysis',
        'Supply chain bottleneck detection',
        'Replenishment optimization',
      ],
      sourcesLabel: 'Insights Delivered',
      sources: [
        'Reduce inventory carrying costs',
        'Improve product availability',
        'Optimize distribution networks',
      ],
    },
  ];

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-navy px-4 sm:px-6 lg:px-8 xl:px-12 w-full md:min-h-screen md:flex md:items-center">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-white text-2xl sm:text-3xl md:text-4xl xl:text-[3rem] leading-[1.2] font-bold mb-6">
            Our CPG / FMCG-Specific <span className="italic">EDW Solution</span>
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
