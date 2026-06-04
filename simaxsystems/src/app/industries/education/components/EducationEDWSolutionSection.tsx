export default function EducationEDWSolutionSection() {
  const pillars = [
    {
      number: '1.',
      title: 'STUDENT LIFECYCLE INTELLIGENCE',
      whatWeBuild: [
        'Admissions analytics',
        'Student performance tracking',
        'Enrollment analytics',
        'Graduation and retention insights',
        'Student success dashboards',
      ],
      sourcesLabel: 'Data Sources Integrated',
      sources: [
        'Student information systems (SIS)',
        'Admissions platforms',
        'CRM systems',
        'Learning management systems (LMS)',
        'Student engagement platforms',
      ],
    },
    {
      number: '2.',
      title: 'LEARNING ANALYTICS',
      whatWeBuild: [
        'Course performance dashboards',
        'Learning engagement analytics',
        'Program outcome monitoring',
        'Student participation tracking',
        'Academic performance insights',
      ],
      sourcesLabel: 'Insights Delivered',
      sources: [
        'Improve student learning outcomes',
        'Identify at-risk students earlier',
        'Enhance program quality',
      ],
    },
    {
      number: '3.',
      title: 'INSTITUTIONAL PERFORMANCE ANALYTICS',
      whatWeBuild: [
        'Department performance dashboards',
        'Faculty workload analytics',
        'Program profitability analysis',
        'Resource utilization tracking',
        'Institution-wide performance monitoring',
      ],
      sourcesLabel: 'Financial Impact',
      sources: [
        'Optimize academic programs',
        'Improve operational efficiency',
        'Support strategic planning',
      ],
    },
    {
      number: '4.',
      title: 'FINANCE & OPERATIONS ANALYTICS',
      whatWeBuild: [
        'Tuition revenue analytics',
        'Scholarship allocation insights',
        'Operational cost monitoring',
        'Budget performance dashboards',
        'Resource planning analytics',
      ],
      sourcesLabel: 'Insights Delivered',
      sources: [
        'Improve financial transparency',
        'Optimize institutional budgets',
        'Enhance operational planning',
      ],
    },
  ];

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-navy px-4 sm:px-6 lg:px-8 xl:px-12 w-full md:min-h-screen md:flex md:items-center">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-white text-2xl sm:text-3xl md:text-4xl xl:text-[3rem] leading-[1.2] font-bold mb-6">
            Our Education-Focused <span className="italic">EDW Solution</span>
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
