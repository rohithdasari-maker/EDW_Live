export default function HospitalityEDWSolutionSection() {
  const pillars = [
    {
      number: '1.',
      title: 'BOOKING & REVENUE INTELLIGENCE',
      whatWeBuild: [
        'Booking channel analytics',
        'Occupancy forecasting',
        'Revenue per available room (RevPAR) analysis',
        'Pricing optimization dashboards',
        'Demand trend analytics',
      ],
      sourcesLabel: 'Data Sources Integrated',
      sources: [
        'Property management systems (PMS)',
        'Online travel agencies (OTAs)',
        'Direct booking engines',
        'Revenue management systems',
        'Payment systems',
      ],
    },
    {
      number: '2.',
      title: 'GUEST 360 ANALYTICS',
      whatWeBuild: [
        'Unified guest profiles',
        'Customer lifetime value analytics',
        'Guest preference tracking',
        'Personalization analytics',
        'Loyalty program insights',
      ],
      sourcesLabel: 'Insights Delivered',
      sources: [
        'Improve guest retention',
        'Increase repeat bookings',
        'Deliver personalized experiences',
      ],
    },
    {
      number: '3.',
      title: 'OPERATIONS PERFORMANCE ANALYTICS',
      whatWeBuild: [
        'Property-level operational dashboards',
        'Service performance monitoring',
        'Staff productivity analytics',
        'Maintenance tracking',
        'Operational cost analysis',
      ],
      sourcesLabel: 'Financial Impact',
      sources: [
        'Improve operational efficiency',
        'Reduce service bottlenecks',
        'Enhance guest satisfaction',
      ],
    },
    {
      number: '4.',
      title: 'DEMAND FORECASTING & MARKET INTELLIGENCE',
      whatWeBuild: [
        'Seasonal demand forecasting',
        'Regional travel trend analysis',
        'Competitor pricing intelligence',
        'Market demand analytics',
        'Capacity planning dashboards',
      ],
      sourcesLabel: 'Insights Delivered',
      sources: [
        'Optimize pricing strategies',
        'Improve resource allocation',
        'Increase occupancy rates',
      ],
    },
  ];

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-navy px-4 sm:px-6 lg:px-8 xl:px-12 w-full md:min-h-screen md:flex md:items-center">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-white text-2xl sm:text-3xl md:text-4xl xl:text-[3rem] leading-[1.2] font-bold mb-6">
            Our Hospitality-Focused <span className="italic">EDW Solution</span>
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
