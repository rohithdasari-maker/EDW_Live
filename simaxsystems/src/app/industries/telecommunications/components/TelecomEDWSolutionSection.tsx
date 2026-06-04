export default function TelecomEDWSolutionSection() {
  const pillars = [
    {
      number: '1.',
      title: 'NETWORK PERFORMANCE INTELLIGENCE',
      whatWeBuild: [
        'Network performance monitoring',
        'Tower-level analytics dashboards',
        'Bandwidth utilization analytics',
        'Service quality monitoring',
        'Network congestion detection',
      ],
      sourcesLabel: 'Data Sources Integrated',
      sources: [
        'OSS systems',
        'Network monitoring platforms',
        'Tower telemetry systems',
        'Network traffic monitoring tools',
        'Infrastructure performance systems',
      ],
    },
    {
      number: '2.',
      title: 'SUBSCRIBER 360 & CHURN ANALYTICS',
      whatWeBuild: [
        'Unified subscriber profiles',
        'Customer usage pattern analytics',
        'Churn prediction models',
        'Customer lifetime value calculations',
        'Customer segmentation analytics',
      ],
      sourcesLabel: 'Insights Delivered',
      sources: [
        'Identify high-risk churn customers',
        'Optimize retention campaigns',
        'Improve customer lifetime value',
      ],
    },
    {
      number: '3.',
      title: 'REVENUE ASSURANCE & BILLING ANALYTICS',
      whatWeBuild: [
        'Usage data reconciliation dashboards',
        'Billing system validation analytics',
        'Revenue leakage detection models',
        'Product-level profitability analytics',
        'Tariff optimization insights',
      ],
      sourcesLabel: 'Financial Impact',
      sources: [
        'Recover lost telecom revenue',
        'Improve billing accuracy',
        'Optimize pricing models',
      ],
    },
    {
      number: '4.',
      title: 'NETWORK INVESTMENT & CAPEX OPTIMIZATION',
      whatWeBuild: [
        'Infrastructure ROI dashboards',
        'Tower performance analytics',
        'Regional demand forecasting',
        'Network expansion planning models',
        '5G infrastructure investment analytics',
      ],
      sourcesLabel: 'Insights Delivered',
      sources: [
        'Prioritize high-return infrastructure investments',
        'Optimize network expansion strategies',
        'Improve capital allocation decisions',
      ],
    },
  ];

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-navy px-4 sm:px-6 lg:px-8 xl:px-12 w-full md:min-h-screen md:flex md:items-center">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-white text-2xl sm:text-3xl md:text-4xl xl:text-[3rem] leading-[1.2] font-bold mb-6">
            Our Telecommunications-Specific <span className="italic">EDW Solution</span>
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
