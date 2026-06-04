export default function TechnologyEDWSolutionSection() {
  const pillars = [
    {
      number: '1.',
      title: 'PRODUCT ANALYTICS PLATFORM',
      whatWeBuild: [
        'Product usage analytics',
        'Feature adoption dashboards',
        'User engagement metrics',
        'Product performance insights',
        'Growth analytics',
      ],
      sourcesLabel: 'Data Sources Integrated',
      sources: [
        'Application databases',
        'Product analytics tools',
        'Customer engagement platforms',
        'API logs',
        'Event tracking systems',
      ],
    },
    {
      number: '2.',
      title: 'PLATFORM PERFORMANCE INTELLIGENCE',
      whatWeBuild: [
        'Infrastructure performance dashboards',
        'System health monitoring analytics',
        'Application performance insights',
        'Cloud infrastructure analytics',
        'Operational performance tracking',
      ],
      sourcesLabel: 'Insights Delivered',
      sources: [
        'Improve system reliability',
        'Optimize infrastructure performance',
        'Monitor application scalability',
      ],
    },
    {
      number: '3.',
      title: 'CUSTOMER & REVENUE ANALYTICS',
      whatWeBuild: [
        'Customer lifecycle analytics',
        'Revenue growth dashboards',
        'Subscription analytics',
        'Customer segmentation insights',
        'Churn prediction models',
      ],
      sourcesLabel: 'Financial Impact',
      sources: [
        'Improve customer retention',
        'Increase product adoption',
        'Optimize revenue growth strategies',
      ],
    },
    {
      number: '4.',
      title: 'ENGINEERING & OPERATIONS ANALYTICS',
      whatWeBuild: [
        'Engineering productivity dashboards',
        'Deployment analytics',
        'Incident monitoring analytics',
        'Development pipeline insights',
        'Operational performance analytics',
      ],
      sourcesLabel: 'Insights Delivered',
      sources: [
        'Improve engineering efficiency',
        'Accelerate product releases',
        'Enhance platform reliability',
      ],
    },
  ];

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-navy px-4 sm:px-6 lg:px-8 xl:px-12 w-full md:min-h-screen md:flex md:items-center">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-white text-2xl sm:text-3xl md:text-4xl xl:text-[3rem] leading-[1.2] font-bold mb-6">
            Our Technology-Focused <span className="italic">EDW Solution</span>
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
