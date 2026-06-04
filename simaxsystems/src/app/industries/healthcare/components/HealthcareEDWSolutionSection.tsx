export default function HealthcareEDWSolutionSection() {
  const pillars = [
    {
      number: '1.',
      title: 'PATIENT 360 DATA HUB',
      whatWeBuild: [
        'Unified patient record across systems',
        'Clinical history consolidation',
        'Patient journey tracking',
        'Care pathway analytics',
        'Patient risk stratification models',
      ],
      sourcesLabel: 'Data Sources Integrated',
      sources: [
        'Electronic Health Records (EHR/EMR)',
        'Laboratory Information Systems (LIS)',
        'Radiology systems (PACS)',
        'Hospital Information Systems (HIS)',
        'Billing & insurance systems',
      ],
    },
    {
      number: '2.',
      title: 'CLINICAL DECISION SUPPORT ANALYTICS',
      whatWeBuild: [
        'Real-time clinical dashboards',
        'Early warning patient risk indicators',
        'Treatment outcome analysis',
        'Length-of-stay optimization models',
        'Readmission prediction models',
      ],
      sourcesLabel: 'Insights Delivered',
      sources: [
        'Faster clinical decisions',
        'Improved patient outcomes',
        'Reduced readmission rates',
      ],
    },
    {
      number: '3.',
      title: 'HEALTHCARE COMPLIANCE & GOVERNANCE',
      whatWeBuild: [
        'Automated NABH reporting',
        'HIPAA compliance monitoring',
        'Patient data access logs',
        'Medical record completeness tracking',
        'Audit-ready healthcare reporting',
      ],
      sourcesLabel: 'Compliance Coverage',
      sources: [
        'HIPAA data privacy standards',
        'NABH accreditation requirements',
        'Clinical audit reporting',
        'Healthcare data governance policies',
      ],
    },
    {
      number: '4.',
      title: 'HOSPITAL OPERATIONS & COST ANALYTICS',
      whatWeBuild: [
        'Bed utilization dashboards',
        'Department profitability analysis',
        'Staff productivity analytics',
        'Patient throughput optimization',
        'Billing and revenue cycle intelligence',
      ],
      sourcesLabel: 'Financial Impact',
      sources: [
        'Improve hospital operational efficiency',
        'Reduce billing leakage',
        'Optimize staff and equipment utilization',
      ],
    },
  ];

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-navy px-4 sm:px-6 lg:px-8 xl:px-12 w-full md:min-h-screen md:flex md:items-center">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-white text-2xl sm:text-3xl md:text-4xl xl:text-[3rem] leading-[1.2] font-bold mb-6">
            Our Healthcare-Specific <span className="italic">EDW Solution</span>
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
