export default function TechnologyStackSection() {
  const techLogos = [
    {
      name: 'Microsoft Azure',
      category: 'Cloud',
      logo: (
        <svg viewBox="0 0 96 96" className="w-10 h-10">
          <defs>
            <linearGradient id="az1" x1="-.441" x2="17.203" y1="15.426" y2="53.996" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#114a8b"/>
              <stop offset="1" stopColor="#0669bc"/>
            </linearGradient>
            <linearGradient id="az2" x1="16.434" x2="24.776" y1="33.931" y2="36.931" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopOpacity=".3"/>
              <stop offset=".071" stopOpacity=".2"/>
              <stop offset=".321" stopOpacity=".1"/>
              <stop offset=".623" stopOpacity=".05"/>
              <stop offset="1" stopOpacity="0"/>
            </linearGradient>
            <linearGradient id="az3" x1="-.441" x2="17.203" y1="15.426" y2="53.996" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#3ccbf4"/>
              <stop offset="1" stopColor="#2892df"/>
            </linearGradient>
          </defs>
          <path d="M33.338 6.544h26.038l-27.03 80.087a4.152 4.152 0 01-3.933 2.824H8.149a4.145 4.145 0 01-3.928-5.47L29.404 9.368a4.152 4.152 0 013.934-2.824z" fill="url(#az1)"/>
          <path d="M71.175 60.261H29.404a1.91 1.91 0 00-1.302 3.31l26.961 25.188a4.171 4.171 0 002.85 1.126h23.725z" fill="#0078d4"/>
          <path d="M33.338 6.544a4.118 4.118 0 00-3.943 2.879L4.252 83.917a4.14 4.14 0 003.897 5.538h20.135a4.443 4.443 0 003.407-2.9l4.857-14.303 17.358 16.218a4.24 4.24 0 002.677.985h23.308l-10.176-29.14-29.62.007L53.27 6.544z" fill="url(#az2)"/>
          <path d="M66.595 9.368a4.145 4.145 0 00-3.928-2.824H33.648a4.145 4.145 0 013.928 2.824l25.184 74.617a4.146 4.146 0 01-3.928 5.47h29.02a4.146 4.146 0 003.927-5.47z" fill="url(#az3)"/>
        </svg>
      )
    },
    {
      name: 'AWS',
      category: 'Cloud',
      logo: (
        <svg viewBox="0 0 80 48" className="w-14 h-8">
          <path d="M22.7 19.5c0 .8.1 1.4.2 1.9.2.5.4.9.7 1.4.1.2.2.4.2.5 0 .2-.1.4-.4.6l-1.3.9c-.2.1-.4.2-.5.2-.2 0-.4-.1-.6-.3-.3-.3-.5-.6-.7-1-.2-.4-.4-.8-.6-1.4-1.5 1.8-3.4 2.7-5.7 2.7-1.6 0-2.9-.5-3.8-1.4-.9-.9-1.4-2.2-1.4-3.7 0-1.6.6-2.9 1.7-3.9 1.1-1 2.6-1.5 4.5-1.5.6 0 1.3.1 2 .2.7.1 1.4.3 2.2.5v-1.4c0-1.4-.3-2.4-.9-3-.6-.6-1.6-.9-3-.9-.6 0-1.3.1-2 .3-.7.2-1.4.4-2 .7-.3.1-.5.2-.6.2-.2 0-.3-.1-.3-.4v-.9c0-.3 0-.5.1-.6.1-.1.3-.3.6-.4.6-.3 1.4-.6 2.2-.8.9-.2 1.8-.3 2.8-.3 2.1 0 3.7.5 4.7 1.5 1 1 1.5 2.5 1.5 4.5v5.9zm-7.9 3c.6 0 1.2-.1 1.9-.4.7-.3 1.3-.7 1.8-1.3.3-.4.5-.8.6-1.2.1-.5.2-1 .2-1.6v-.8c-.6-.1-1.2-.3-1.8-.4-.6-.1-1.2-.1-1.8-.1-1.3 0-2.2.3-2.8.8-.6.5-.9 1.3-.9 2.2 0 .9.2 1.5.7 2 .5.5 1.2.8 2.1.8zm15.1 2c-.3 0-.5-.1-.6-.2-.1-.1-.3-.4-.4-.7l-4.4-14.5c-.1-.4-.2-.6-.2-.8 0-.3.2-.5.5-.5h2c.3 0 .5.1.7.2.1.1.3.4.4.7l3.1 12.3 2.9-12.3c.1-.4.2-.6.4-.7.2-.1.4-.2.7-.2h1.6c.3 0 .5.1.7.2.1.1.3.4.4.7l2.9 12.4 3.2-12.4c.1-.4.3-.6.4-.7.2-.1.4-.2.7-.2h1.9c.3 0 .5.2.5.5 0 .1 0 .2-.1.4 0 .1-.1.3-.2.5l-4.5 14.5c-.1.4-.3.6-.4.7-.2.1-.4.2-.6.2h-1.7c-.3 0-.5-.1-.7-.2-.1-.1-.3-.4-.4-.7l-2.9-12-2.9 12c-.1.4-.2.6-.4.7-.2.1-.4.2-.7.2h-1.7zm24 .5c-1 0-2-.1-3-.4-.9-.3-1.7-.6-2.2-1-.3-.2-.5-.4-.5-.6v-.9c0-.3.1-.4.4-.4.1 0 .2 0 .4.1.1.1.3.1.4.2.6.3 1.2.5 1.9.6.7.2 1.3.2 2 .2 1.1 0 1.9-.2 2.5-.6.6-.4.9-.9.9-1.6 0-.5-.1-.9-.4-1.2-.3-.3-.9-.6-1.7-.9l-2.4-.7c-1.2-.4-2.1-.9-2.7-1.6-.6-.7-.9-1.5-.9-2.4 0-.7.1-1.3.5-1.8.3-.5.7-1 1.2-1.4.5-.4 1.1-.7 1.8-.9.7-.2 1.4-.3 2.2-.3.4 0 .8 0 1.2.1.4.1.8.1 1.2.2.4.1.7.2 1 .3.3.1.5.2.7.3.2.1.4.3.5.4.1.1.1.3.1.5v.9c0 .3-.1.4-.4.4-.1 0-.4-.1-.7-.3-.9-.4-2-.6-3.1-.6-1 0-1.7.2-2.3.5-.5.3-.8.8-.8 1.5 0 .5.2.9.5 1.2.3.3 1 .6 1.9.9l2.4.7c1.2.4 2 .9 2.6 1.5.6.7.8 1.4.8 2.3 0 .7-.1 1.4-.5 1.9-.3.6-.7 1.1-1.3 1.5-.5.4-1.2.7-1.9.9-.8.2-1.6.3-2.5.3z" fill="#252F3E"/>
          <path d="M67.3 34.3c-8.2 6-20.1 9.2-30.4 9.2-14.4 0-27.3-5.3-37.1-14.1-.8-.7-.1-1.6.8-1.1 10.6 6.1 23.6 9.8 37.1 9.8 9.1 0 19.1-1.9 28.3-5.8 1.4-.6 2.5.9 1.3 2z" fill="#FF9900"/>
          <path d="M70.7 30.4c-1-.3-6.6-.5-9.8.4-.8.2-1-.6-.2-.9 4.8-1.7 12.7-1.3 13.6-.2.9 1.1-.2 8.7-4.7 12.3-.7.6-1.3.3-1-.4 1-2.5 3.2-8.1 2.1-11.2z" fill="#FF9900"/>
        </svg>
      )
    },
    {
      name: 'Snowflake',
      category: 'Data Warehouse',
      logo: (
        <svg viewBox="0 0 100 100" className="w-10 h-10">
          <path d="M50 5 L50 95 M5 50 L95 50 M18 18 L82 82 M82 18 L18 82" stroke="#29B5E8" strokeWidth="8" strokeLinecap="round"/>
          <circle cx="50" cy="50" r="8" fill="#29B5E8"/>
          <circle cx="50" cy="5" r="5" fill="#29B5E8"/>
          <circle cx="50" cy="95" r="5" fill="#29B5E8"/>
          <circle cx="5" cy="50" r="5" fill="#29B5E8"/>
          <circle cx="95" cy="50" r="5" fill="#29B5E8"/>
          <circle cx="18" cy="18" r="5" fill="#29B5E8"/>
          <circle cx="82" cy="82" r="5" fill="#29B5E8"/>
          <circle cx="82" cy="18" r="5" fill="#29B5E8"/>
          <circle cx="18" cy="82" r="5" fill="#29B5E8"/>
        </svg>
      )
    },
    {
      name: 'Informatica',
      category: 'ETL / Integration',
      logo: (
        <svg viewBox="0 0 120 40" className="w-20 h-8">
          <rect x="0" y="8" width="24" height="24" rx="4" fill="#FF4B00"/>
          <text x="12" y="24" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">i</text>
          <text x="34" y="26" fill="#1a1a1a" fontSize="13" fontWeight="600" fontFamily="Arial">nformatica</text>
        </svg>
      )
    },
    {
      name: 'Power BI',
      category: 'Business Intelligence',
      logo: (
        <svg viewBox="0 0 48 48" className="w-10 h-10">
          <rect x="4" y="20" width="10" height="24" rx="2" fill="#F2C811"/>
          <rect x="18" y="12" width="10" height="32" rx="2" fill="#F2C811" opacity="0.8"/>
          <rect x="32" y="4" width="10" height="40" rx="2" fill="#F2C811" opacity="0.6"/>
          <rect x="4" y="4" width="10" height="12" rx="2" fill="#E8A000"/>
        </svg>
      )
    },
    {
      name: 'Qlik',
      category: 'Analytics',
      logo: (
        <svg viewBox="0 0 80 40" className="w-14 h-8">
          <circle cx="20" cy="20" r="16" fill="#009845"/>
          <circle cx="20" cy="20" r="8" fill="white"/>
          <circle cx="20" cy="20" r="4" fill="#009845"/>
          <text x="42" y="26" fill="#1a1a1a" fontSize="16" fontWeight="700" fontFamily="Arial">lik</text>
        </svg>
      )
    },
    {
      name: 'Collibra',
      category: 'Data Governance',
      logo: (
        <svg viewBox="0 0 100 40" className="w-16 h-8">
          <circle cx="20" cy="20" r="14" fill="#0C2340"/>
          <path d="M14 20 A6 6 0 1 1 26 20" stroke="#00B4E0" strokeWidth="3" fill="none" strokeLinecap="round"/>
          <circle cx="26" cy="20" r="3" fill="#00B4E0"/>
          <text x="40" y="26" fill="#0C2340" fontSize="13" fontWeight="600" fontFamily="Arial">Collibra</text>
        </svg>
      )
    },
    {
      name: 'dbt',
      category: 'Data Transformation',
      logo: (
        <svg viewBox="0 0 80 40" className="w-14 h-8">
          <rect x="2" y="8" width="24" height="24" rx="12" fill="#FF694A"/>
          <text x="14" y="25" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">dbt</text>
          <text x="34" y="26" fill="#1a1a1a" fontSize="14" fontWeight="600" fontFamily="Arial">dbt</text>
        </svg>
      )
    },
  ];

  return (
    <section className="py-24 bg-white px-4 sm:px-6 lg:px-8 xl:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-navy text-2xl sm:text-3xl md:text-4xl xl:text-[3rem] leading-[1.2] font-bold mb-6">
            Secure, Compliant Architecture for <span className="italic">Banking</span>
          </h2>
        </div>

        {/* Financial Services-Specific Considerations */}
        <div className="max-w-5xl mx-auto mb-14">
          <div className="bg-cream rounded-2xl p-8 md:p-10 border border-gray-200">
            <h3 className="font-serif text-navy text-2xl font-bold mb-6">Financial Services-Specific Considerations</h3>
            <div className="mb-8">
              <h4 className="text-navy font-bold text-lg mb-4">DATA SECURITY & COMPLIANCE:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-charcoal">
                {[
                  'PCI-DSS compliant (card data security)',
                  'RBI data localization requirements (India)',
                  'Encryption at rest & in transit (AES-256)',
                  'Role-based access control (RBAC)',
                  'Immutable audit logs (regulatory compliance)',
                ]?.map((item, i) => (
                  <p key={i} className="flex items-start">
                    <span className="text-gold mr-2 font-bold flex-shrink-0">•</span>
                    <span>{item}</span>
                  </p>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-navy font-bold text-lg mb-4">RECOMMENDED STACK:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: 'Cloud:', desc: 'Azure or AWS (both RBI-compliant for India)' },
                  { label: 'Warehouse:', desc: 'Snowflake (with data masking for PII/PCI)' },
                  { label: 'ETL:', desc: 'Informatica PowerCenter (banking-proven)' },
                  { label: 'BI:', desc: 'Power BI or Qlik (regulatory reporting capabilities)' },
                  { label: 'Governance:', desc: 'Collibra (data lineage for audit trails)' },
                ]?.map((item, i) => (
                  <div key={i} className="bg-white rounded-xl p-4 border border-gray-200">
                    <p className="text-navy font-semibold mb-1">{item?.label}</p>
                    <p className="text-charcoal text-sm">{item?.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Technology Partner Logos */}
        <div>
          <p className="text-center text-charcoal/50 text-sm uppercase tracking-widest mb-8 font-medium">Technology Partners</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {techLogos?.map((tech, i) => (
              <div key={i} className="bg-cream border border-gray-200 rounded-xl p-5 flex flex-col items-center justify-center gap-3 hover:border-gold/40 hover:shadow-md transition-all duration-300 group">
                <div className="flex items-center justify-center h-12 w-full">
                  {tech?.logo}
                </div>
                <div className="text-center">
                  <p className="text-navy font-semibold text-sm">{tech?.name}</p>
                  <p className="text-charcoal/50 text-xs mt-0.5">{tech?.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}