export default function TelecomTechStackSection() {
  const techPartners = [
    { name: 'AWS', category: 'Cloud', logo: (<svg viewBox="0 0 80 48" className="w-16 h-10" xmlns="http://www.w3.org/2000/svg"><text x="40" y="22" textAnchor="middle" fill="#FF9900" fontSize="11" fontWeight="bold" fontFamily="sans-serif">aws</text><text x="40" y="36" textAnchor="middle" fill="#232F3E" fontSize="7" fontFamily="sans-serif">Amazon Web Services</text></svg>) },
    { name: 'Azure', category: 'Cloud', logo: (<svg viewBox="0 0 80 48" className="w-16 h-10" xmlns="http://www.w3.org/2000/svg"><path d="M 20 28 L 32 10 L 44 28 Z" fill="#0078D4" opacity="0.9" /><path d="M 36 28 L 48 10 L 60 28 Z" fill="#0078D4" opacity="0.6" /><text x="40" y="42" textAnchor="middle" fill="#0078D4" fontSize="7" fontWeight="bold" fontFamily="sans-serif">Microsoft Azure</text></svg>) },
    { name: 'Google Cloud', category: 'Cloud', logo: (<svg viewBox="0 0 80 48" className="w-16 h-10" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="8" fill="#4285F4" /><circle cx="38" cy="24" r="8" fill="#EA4335" /><circle cx="52" cy="24" r="8" fill="#FBBC05" /><circle cx="38" cy="24" r="8" fill="#34A853" opacity="0.6" /><text x="40" y="40" textAnchor="middle" fill="#5F6368" fontSize="6" fontFamily="sans-serif">Google Cloud</text></svg>) },
    { name: 'Snowflake', category: 'Warehouse', logo: (<svg viewBox="0 0 80 48" className="w-16 h-10" xmlns="http://www.w3.org/2000/svg"><text x="40" y="20" textAnchor="middle" fill="#29B5E8" fontSize="10" fontWeight="bold" fontFamily="sans-serif">❄</text><text x="40" y="32" textAnchor="middle" fill="#29B5E8" fontSize="9" fontWeight="bold" fontFamily="sans-serif">Snowflake</text><text x="40" y="42" textAnchor="middle" fill="#6b7280" fontSize="6" fontFamily="sans-serif">Data Warehouse</text></svg>) },
    { name: 'BigQuery', category: 'Warehouse', logo: (<svg viewBox="0 0 80 48" className="w-16 h-10" xmlns="http://www.w3.org/2000/svg"><path d="M 40 8 L 52 14 L 52 26 L 40 32 L 28 26 L 28 14 Z" fill="#4285F4" opacity="0.8" /><path d="M 40 8 L 52 14 L 40 20 L 28 14 Z" fill="#4285F4" /><text x="40" y="42" textAnchor="middle" fill="#4285F4" fontSize="7" fontWeight="bold" fontFamily="sans-serif">BigQuery</text></svg>) },
    { name: 'Redshift', category: 'Warehouse', logo: (<svg viewBox="0 0 80 48" className="w-16 h-10" xmlns="http://www.w3.org/2000/svg"><path d="M 40 8 L 56 18 L 56 30 L 40 40 L 24 30 L 24 18 Z" fill="#8C4FFF" opacity="0.8" /><text x="40" y="24" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold" fontFamily="sans-serif">RS</text><text x="40" y="44" textAnchor="middle" fill="#8C4FFF" fontSize="7" fontFamily="sans-serif">Redshift</text></svg>) },
    { name: 'Kafka', category: 'ETL', logo: (<svg viewBox="0 0 80 48" className="w-16 h-10" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="18" r="8" fill="#231F20" opacity="0.85" /><line x1="40" y1="26" x2="28" y2="38" stroke="#231F20" strokeWidth="2" /><line x1="40" y1="26" x2="52" y2="38" stroke="#231F20" strokeWidth="2" /><circle cx="28" cy="38" r="4" fill="#231F20" opacity="0.7" /><circle cx="52" cy="38" r="4" fill="#231F20" opacity="0.7" /><text x="40" y="48" textAnchor="middle" fill="#231F20" fontSize="6" fontWeight="bold" fontFamily="sans-serif">Apache Kafka</text></svg>) },
    { name: 'Azure Data Factory', category: 'ETL', logo: (<svg viewBox="0 0 80 48" className="w-16 h-10" xmlns="http://www.w3.org/2000/svg"><path d="M 20 28 L 32 10 L 44 28 Z" fill="#0078D4" opacity="0.9" /><path d="M 36 28 L 48 10 L 60 28 Z" fill="#0078D4" opacity="0.6" /><text x="40" y="42" textAnchor="middle" fill="#0078D4" fontSize="6" fontWeight="bold" fontFamily="sans-serif">Azure Data Factory</text></svg>) },
    { name: 'Informatica', category: 'ETL', logo: (<svg viewBox="0 0 80 48" className="w-16 h-10" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="20" r="12" fill="#FF4D00" opacity="0.85" /><text x="40" y="24" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold" fontFamily="sans-serif">i</text><text x="40" y="40" textAnchor="middle" fill="#FF4D00" fontSize="7" fontWeight="bold" fontFamily="sans-serif">Informatica</text></svg>) },
    { name: 'Power BI', category: 'BI', logo: (<svg viewBox="0 0 80 48" className="w-16 h-10" xmlns="http://www.w3.org/2000/svg"><rect x="22" y="22" width="10" height="14" rx="1" fill="#F2C811" /><rect x="35" y="16" width="10" height="20" rx="1" fill="#F2C811" opacity="0.8" /><rect x="48" y="10" width="10" height="26" rx="1" fill="#F2C811" opacity="0.6" /><text x="40" y="44" textAnchor="middle" fill="#F2C811" fontSize="7" fontWeight="bold" fontFamily="sans-serif">Power BI</text></svg>) },
    { name: 'Tableau', category: 'BI', logo: (<svg viewBox="0 0 80 48" className="w-16 h-10" xmlns="http://www.w3.org/2000/svg"><line x1="40" y1="8" x2="40" y2="32" stroke="#E97627" strokeWidth="3" /><line x1="28" y1="14" x2="52" y2="26" stroke="#4E79A7" strokeWidth="3" /><line x1="52" y1="14" x2="28" y2="26" stroke="#59A14F" strokeWidth="3" /><circle cx="40" cy="20" r="4" fill="#E97627" /><text x="40" y="44" textAnchor="middle" fill="#E97627" fontSize="8" fontWeight="bold" fontFamily="sans-serif">Tableau</text></svg>) },
    { name: 'dbt', category: 'Analytics', logo: (<svg viewBox="0 0 80 48" className="w-16 h-10" xmlns="http://www.w3.org/2000/svg"><path d="M 30 24 A 12 12 0 0 1 42 12 L 50 20 A 4 4 0 0 0 42 28 Z" fill="#FF694A" /><path d="M 50 24 A 12 12 0 0 1 38 36 L 30 28 A 4 4 0 0 0 38 20 Z" fill="#FF694A" opacity="0.6" /><text x="40" y="44" textAnchor="middle" fill="#FF694A" fontSize="9" fontWeight="bold" fontFamily="sans-serif">dbt</text></svg>) },
  ];

  return (
    <section className="py-24 bg-white px-4 sm:px-6 lg:px-8 xl:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-navy text-2xl sm:text-3xl md:text-4xl xl:text-[3rem] leading-[1.2] font-bold mb-4">
            Scalable Architecture for <span className="italic">Telecom-Scale Data</span>
          </h2>
          <p className="text-charcoal/70 text-lg max-w-2xl mx-auto">Enterprise-grade technology stack built for the demands of telecom data.</p>
        </div>

        <div className="max-w-5xl mx-auto mb-16">
          <div className="bg-cream rounded-2xl p-8 md:p-10 border border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <h4 className="text-navy font-bold text-base uppercase tracking-wider mb-4">Data Integration</h4>
                <div className="space-y-2 text-charcoal">
                  {['OSS/BSS platforms','Network monitoring systems','Subscriber management systems','Billing and revenue systems','5G network telemetry data']?.map((item, i) => (
                    <p key={i} className="flex items-start text-sm"><span className="text-gold mr-2 font-bold mt-0.5">•</span><span>{item}</span></p>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-navy font-bold text-base uppercase tracking-wider mb-4">Recommended Stack</h4>
                <div className="space-y-3">
                  {[
                    { label: 'Cloud', value: 'AWS / Azure / GCP (supports telecom-scale traffic data)' },
                    { label: 'Warehouse', value: 'Snowflake / BigQuery / Redshift' },
                    { label: 'ETL', value: 'Kafka / Azure Data Factory / Informatica' },
                    { label: 'BI', value: 'Power BI / Tableau' },
                    { label: 'Analytics', value: 'Python ML models for churn prediction and traffic forecasting' },
                  ]?.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="text-navy font-semibold text-sm min-w-[80px]">{item?.label}:</span>
                      <span className="text-charcoal text-sm">{item?.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <p className="text-center text-navy font-semibold text-sm uppercase tracking-widest mb-8 opacity-60">Technology Partners</p>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4">
            {techPartners?.map((partner, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-xl p-3 flex flex-col items-center justify-center hover:border-gold/40 hover:shadow-md transition-all duration-300 group cursor-pointer">
                <div className="flex items-center justify-center h-10 w-full">{partner?.logo}</div>
                <p className="text-[10px] text-charcoal/50 text-center mt-1 group-hover:text-charcoal/70 transition-colors leading-tight">{partner?.category}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
