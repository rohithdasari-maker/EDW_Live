export default function TransportationEDWSolutionSection() {
  const pillars = [
    {
      number: '1.',
      title: 'FLEET PERFORMANCE INTELLIGENCE',
      whatWeBuild: [
        'Fleet utilization analytics',
        'Vehicle performance monitoring',
        'Maintenance analytics dashboards',
        'Fleet availability insights',
        'Operational efficiency tracking',
      ],
      sourcesLabel: 'Data Sources Integrated',
      sources: [
        'Fleet management systems',
        'Vehicle telematics platforms',
        'Maintenance systems',
        'Fuel monitoring systems',
        'GPS tracking systems',
      ],
    },
    {
      number: '2.',
      title: 'ROUTE & DELIVERY OPTIMIZATION ANALYTICS',
      whatWeBuild: [
        'Route efficiency dashboards',
        'Delivery time analytics',
        'Traffic and route pattern analysis',
        'Logistics network optimization',
        'Capacity planning insights',
      ],
      sourcesLabel: 'Insights Delivered',
      sources: [
        'Improve route planning',
        'Reduce delivery delays',
        'Increase operational efficiency',
      ],
    },
    {
      number: '3.',
      title: 'COST & FUEL ANALYTICS',
      whatWeBuild: [
        'Fuel consumption dashboards',
        'Maintenance cost analytics',
        'Operating cost tracking',
        'Cost per mile analysis',
        'Fleet cost optimization models',
      ],
      sourcesLabel: 'Financial Impact',
      sources: [
        'Reduce fuel expenses',
        'Optimize maintenance schedules',
        'Improve cost management',
      ],
    },
    {
      number: '4.',
      title: 'SERVICE PERFORMANCE & CUSTOMER ANALYTICS',
      whatWeBuild: [
        'Delivery performance dashboards',
        'Customer service analytics',
        'On-time delivery tracking',
        'Service level agreement monitoring',
        'Operational performance reports',
      ],
      sourcesLabel: 'Insights Delivered',
      sources: [
        'Improve delivery reliability',
        'Increase customer satisfaction',
        'Monitor operational performance',
      ],
    },
  ];

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-navy px-4 sm:px-6 lg:px-8 xl:px-12 w-full md:min-h-screen md:flex md:items-center">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-white text-2xl sm:text-3xl md:text-4xl xl:text-[3rem] leading-[1.2] font-bold mb-6">
            Our Transportation-Focused <span className="italic">EDW Solution</span>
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
