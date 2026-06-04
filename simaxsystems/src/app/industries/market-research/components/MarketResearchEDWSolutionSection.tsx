export default function MarketResearchEDWSolutionSection() {
  const pillars = [
    {
      number: '1.',
      title: 'RESEARCH DATA INTEGRATION',
      whatWeBuild: [
        'Survey data pipelines',
        'Panel data integration',
        'External market data integration',
        'Research project databases',
        'Unified consumer insights platform',
      ],
      sourcesLabel: 'Data Sources Integrated',
      sources: [
        'Survey platforms',
        'Consumer panels',
        'Social listening platforms',
        'External market datasets',
        'Internal research databases',
      ],
    },
    {
      number: '2.',
      title: 'ADVANCED RESEARCH ANALYTICS',
      whatWeBuild: [
        'Cross-study analytics',
        'Consumer behavior dashboards',
        'Market trend analysis',
        'Brand performance analytics',
        'Segmentation insights',
      ],
      sourcesLabel: 'Insights Delivered',
      sources: [
        'Identify emerging consumer trends',
        'Improve research depth',
        'Deliver more strategic insights to clients',
      ],
    },
    {
      number: '3.',
      title: 'CLIENT REPORTING & INSIGHT DELIVERY',
      whatWeBuild: [
        'Client reporting dashboards',
        'Automated insight delivery systems',
        'Research visualization dashboards',
        'Interactive data exploration tools',
        'Executive research summaries',
      ],
      sourcesLabel: 'Financial Impact',
      sources: [
        'Reduce report preparation time',
        'Improve client satisfaction',
        'Accelerate insight delivery',
      ],
    },
    {
      number: '4.',
      title: 'RESEARCH OPERATIONS INTELLIGENCE',
      whatWeBuild: [
        'Project performance analytics',
        'Research productivity dashboards',
        'Panel performance monitoring',
        'Operational cost analysis',
        'Resource utilization analytics',
      ],
      sourcesLabel: 'Insights Delivered',
      sources: [
        'Improve research efficiency',
        'Optimize project delivery',
        'Enhance operational performance',
      ],
    },
  ];

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-navy px-4 sm:px-6 lg:px-8 xl:px-12 w-full md:min-h-screen md:flex md:items-center">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-white text-2xl sm:text-3xl md:text-4xl xl:text-[3rem] leading-[1.2] font-bold mb-6">
            Our Market Research-Focused <span className="italic">EDW Solution</span>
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
