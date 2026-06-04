export default function FinancialDashboardsSection() {
  return (
    <section className="py-24 bg-cream px-4 sm:px-6 lg:px-8 xl:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-navy text-2xl sm:text-3xl md:text-4xl xl:text-[3rem] leading-[1.2] font-bold mb-4">
            Role-Specific Intelligence for Every <span className="italic">Stakeholder</span>
          </h2>
          <p className="text-charcoal/60 text-base sm:text-lg max-w-2xl mx-auto">
            Purpose-built dashboards for every decision-maker in your institution.
          </p>
        </div>

        {/* Dashboard 1: CEO / CFO */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-10">
          <div className="px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-4">
            <h3 className="font-serif text-navy text-2xl font-bold mb-1">Dashboard 1: CEO / CFO Dashboard</h3>
            <p className="text-charcoal/50 text-sm">Executive financial performance overview</p>
          </div>
          <div className="px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8">
            <div className="bg-[#0f1829] rounded-xl p-5 border border-white/10">
              {/* Top KPI row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
                {[
                  { label: 'NIM', value: '3.42%', change: '+0.18%', up: true },
                  { label: 'AUM', value: '₹10,240Cr', change: '+12.4%', up: true },
                  { label: 'NPA Ratio', value: '2.1%', change: '-0.3%', up: false },
                  { label: 'CAR (BASEL III)', value: '14.2%', change: 'Compliant', up: true },
                ]?.map((kpi, i) => (
                  <div key={i} className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <p className="text-white/40 text-[10px] uppercase tracking-wider mb-1">{kpi?.label}</p>
                    <p className="text-white font-bold text-lg leading-tight">{kpi?.value}</p>
                    <p className={`text-xs mt-0.5 font-medium ${kpi?.up ? 'text-emerald-400' : 'text-red-400'}`}>{kpi?.change}</p>
                  </div>
                ))}
              </div>

              {/* Charts row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                {/* NIM Trend Line Chart */}
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <p className="text-white/50 text-xs uppercase tracking-wider mb-3">NIM Trend (12M)</p>
                  <svg viewBox="0 0 200 80" className="w-full h-16">
                    <defs>
                      <linearGradient id="nim-fill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#C5A572" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#C5A572" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M10,60 L28,52 L46,55 L64,44 L82,48 L100,38 L118,42 L136,32 L154,28 L172,22 L190,18" fill="none" stroke="#C5A572" strokeWidth="2" strokeLinecap="round" />
                    <path d="M10,60 L28,52 L46,55 L64,44 L82,48 L100,38 L118,42 L136,32 L154,28 L172,22 L190,18 L190,80 L10,80 Z" fill="url(#nim-fill)" />
                    {[{x:10,y:60},{x:64,y:44},{x:118,y:42},{x:172,y:22},{x:190,y:18}]?.map((p,i)=>(
                      <circle key={i} cx={p?.x} cy={p?.y} r="2.5" fill="#C5A572" />
                    ))}
                  </svg>
                </div>

                {/* AUM Growth Bar Chart */}
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <p className="text-white/50 text-xs uppercase tracking-wider mb-3">AUM Growth (Quarterly)</p>
                  <svg viewBox="0 0 200 80" className="w-full h-16">
                    {[
                      { x: 15, h: 40, label: 'Q1' },
                      { x: 55, h: 52, label: 'Q2' },
                      { x: 95, h: 48, label: 'Q3' },
                      { x: 135, h: 62, label: 'Q4' },
                      { x: 175, h: 72, label: 'Q5' },
                    ]?.map((bar, i) => (
                      <g key={i}>
                        <rect x={bar?.x} y={80 - bar?.h} width="25" height={bar?.h} fill="#C5A572" opacity={0.3 + i * 0.12} rx="2" />
                        <text x={bar?.x + 12} y="78" textAnchor="middle" fill="#ffffff40" fontSize="7">{bar?.label}</text>
                      </g>
                    ))}
                  </svg>
                </div>

                {/* Capital Adequacy Gauge */}
                <div className="bg-white/5 rounded-lg p-4 border border-white/10 flex flex-col items-center justify-center">
                  <p className="text-white/50 text-xs uppercase tracking-wider mb-2">Capital Adequacy Ratio</p>
                  <svg viewBox="0 0 120 70" className="w-28 h-16">
                    <path d="M15,60 A45,45 0 0,1 105,60" fill="none" stroke="#ffffff10" strokeWidth="8" strokeLinecap="round" />
                    <path d="M15,60 A45,45 0 0,1 105,60" fill="none" stroke="#C5A572" strokeWidth="8" strokeLinecap="round"
                      strokeDasharray="141" strokeDashoffset="40" />
                    <text x="60" y="55" textAnchor="middle" fill="#C5A572" fontSize="14" fontWeight="bold">14.2%</text>
                    <text x="60" y="68" textAnchor="middle" fill="#ffffff50" fontSize="7">Min: 10.5%</text>
                  </svg>
                </div>
              </div>

              {/* Branch profitability heatmap */}
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <p className="text-white/50 text-xs uppercase tracking-wider mb-3">Branch Profitability Heatmap</p>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-12 gap-1.5">
                  {['Mumbai-1','Delhi-2','Pune-3','Chennai-4','Hyd-5','Blr-6','Kol-7','Ahm-8','Jaipur-9','Lucknow-10','Surat-11','Nagpur-12']?.map((branch, i) => {
                    const intensity = [0.9,0.7,0.5,0.85,0.6,0.75,0.4,0.65,0.8,0.55,0.45,0.7]?.[i];
                    return (
                      <div key={i} className="rounded p-1.5 text-center" style={{ backgroundColor: `rgba(197,165,114,${intensity * 0.4})`, border: `1px solid rgba(197,165,114,${intensity * 0.3})` }}>
                        <p className="text-white/60 text-[8px] leading-tight truncate">{branch}</p>
                      </div>
                    );
                  })}
                </div>
                <div className="flex items-center gap-2 mt-2 justify-end">
                  <span className="text-white/30 text-[9px]">Low</span>
                  <div className="flex gap-0.5">
                    {[0.15,0.25,0.35,0.45,0.55]?.map((o,i)=>(
                      <div key={i} className="w-4 h-2 rounded-sm" style={{ backgroundColor: `rgba(197,165,114,${o})` }}></div>
                    ))}
                  </div>
                  <span className="text-white/30 text-[9px]">High</span>
                </div>
              </div>
            </div>

            {/* KPIs + Actions */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-3">
                {['Revenue Growth & Profitability','Capital Ratios & Compliance','Customer Acquisition & Retention','Asset Quality (NPA)']?.map((kpi,i)=>(
                  <span key={i} className="text-xs text-charcoal/70 bg-cream border border-gray-200 rounded-full px-3 py-1">✓ {kpi}</span>
                ))}
              </div>
              <div className="flex gap-3">
                <button className="bg-navy hover:bg-navy/90 text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-all">View Demo</button>
                <button className="border-2 border-navy text-navy font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-navy/5 transition-all">Request Customization</button>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard 2: Risk & Compliance */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-10">
          <div className="px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-4">
            <h3 className="font-serif text-navy text-2xl font-bold mb-1">Dashboard 2: Risk & Compliance Dashboard</h3>
            <p className="text-charcoal/50 text-sm">Real-time fraud, AML/CFT, and regulatory monitoring</p>
          </div>
          <div className="px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8">
            <div className="bg-[#0f1829] rounded-xl p-5 border border-white/10">
              {/* Top row: fraud alerts + KYC gauge */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                {/* Fraud Alerts */}
                <div className="md:col-span-2 bg-white/5 rounded-lg p-4 border border-white/10">
                  <p className="text-white/50 text-xs uppercase tracking-wider mb-3">Live Fraud Alerts</p>
                  <div className="space-y-2">
                    {[
                      { id: 'TXN-8821', amount: '₹4,20,000', risk: 'HIGH', color: 'bg-red-500/20 border-red-500/40 text-red-400' },
                      { id: 'TXN-8819', amount: '₹85,000', risk: 'MEDIUM', color: 'bg-amber-500/20 border-amber-500/40 text-amber-400' },
                      { id: 'TXN-8815', amount: '₹12,500', risk: 'LOW', color: 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400' },
                      { id: 'TXN-8810', amount: '₹2,10,000', risk: 'HIGH', color: 'bg-red-500/20 border-red-500/40 text-red-400' },
                    ]?.map((alert, i) => (
                      <div key={i} className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2 border border-white/10">
                        <span className="text-white/70 text-xs font-mono">{alert?.id}</span>
                        <span className="text-white/60 text-xs">{alert?.amount}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${alert?.color}`}>{alert?.risk}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* KYC Gauge */}
                <div className="bg-white/5 rounded-lg p-4 border border-white/10 flex flex-col items-center justify-center">
                  <p className="text-white/50 text-xs uppercase tracking-wider mb-2">KYC Completeness</p>
                  <svg viewBox="0 0 120 70" className="w-28 h-16">
                    <path d="M15,60 A45,45 0 0,1 105,60" fill="none" stroke="#ffffff10" strokeWidth="8" strokeLinecap="round" />
                    <path d="M15,60 A45,45 0 0,1 105,60" fill="none" stroke="#10b981" strokeWidth="8" strokeLinecap="round"
                      strokeDasharray="141" strokeDashoffset="8" />
                    <text x="60" y="55" textAnchor="middle" fill="#10b981" fontSize="14" fontWeight="bold">94%</text>
                    <text x="60" y="68" textAnchor="middle" fill="#ffffff50" fontSize="7">Target: 98%</text>
                  </svg>
                </div>
              </div>

              {/* Bottom row: credit risk donut + AML table */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Credit Risk Concentration */}
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <p className="text-white/50 text-xs uppercase tracking-wider mb-3">Credit Risk by Sector</p>
                  <div className="flex items-center gap-4">
                    <svg viewBox="0 0 80 80" className="w-20 h-20 flex-shrink-0">
                      <circle cx="40" cy="40" r="28" fill="none" stroke="#C5A572" strokeWidth="14" strokeDasharray="44 132" strokeDashoffset="0" />
                      <circle cx="40" cy="40" r="28" fill="none" stroke="#3b82f6" strokeWidth="14" strokeDasharray="35 141" strokeDashoffset="-44" />
                      <circle cx="40" cy="40" r="28" fill="none" stroke="#10b981" strokeWidth="14" strokeDasharray="28 148" strokeDashoffset="-79" />
                      <circle cx="40" cy="40" r="28" fill="none" stroke="#f59e0b" strokeWidth="14" strokeDasharray="69 107" strokeDashoffset="-107" />
                      <circle cx="40" cy="40" r="20" fill="#0f1829" />
                    </svg>
                    <div className="space-y-1.5">
                      {[
                        { label: 'Real Estate', pct: '32%', color: '#C5A572' },
                        { label: 'Manufacturing', pct: '25%', color: '#3b82f6' },
                        { label: 'Retail', pct: '20%', color: '#10b981' },
                        { label: 'Others', pct: '23%', color: '#f59e0b' },
                      ]?.map((item, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item?.color }}></div>
                          <span className="text-white/60 text-[10px]">{item?.label}</span>
                          <span className="text-white/80 text-[10px] font-semibold ml-auto">{item?.pct}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* AML Flagging Table */}
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <p className="text-white/50 text-xs uppercase tracking-wider mb-3">AML Transaction Flags</p>
                  <table className="w-full text-[10px]">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-white/40 text-left pb-2 font-medium">Account</th>
                        <th className="text-white/40 text-right pb-2 font-medium">Amount</th>
                        <th className="text-white/40 text-right pb-2 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="space-y-1">
                      {[
                        { acc: 'AC-****4421', amt: '₹18L', status: 'Flagged', color: 'text-red-400' },
                        { acc: 'AC-****8832', amt: '₹7.2L', status: 'Review', color: 'text-amber-400' },
                        { acc: 'AC-****2291', amt: '₹32L', status: 'Flagged', color: 'text-red-400' },
                        { acc: 'AC-****5510', amt: '₹4.5L', status: 'Clear', color: 'text-emerald-400' },
                      ]?.map((row, i) => (
                        <tr key={i} className="border-b border-white/5">
                          <td className="text-white/60 py-1.5 font-mono">{row?.acc}</td>
                          <td className="text-white/70 text-right py-1.5">{row?.amt}</td>
                          <td className={`text-right py-1.5 font-semibold ${row?.color}`}>{row?.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-3">
                {['Fraud Detection Rate','AML/CFT Compliance','Credit Risk Concentration','Regulatory Readiness']?.map((kpi,i)=>(
                  <span key={i} className="text-xs text-charcoal/70 bg-cream border border-gray-200 rounded-full px-3 py-1">✓ {kpi}</span>
                ))}
              </div>
              <div className="flex gap-3">
                <button className="bg-navy hover:bg-navy/90 text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-all">View Demo</button>
                <button className="border-2 border-navy text-navy font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-navy/5 transition-all">Request Customization</button>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard 3: Retail Banking / Loan Operations */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
          <div className="px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-4">
            <h3 className="font-serif text-navy text-2xl font-bold mb-1">Dashboard 3: Retail Banking / Loan Operations</h3>
            <p className="text-charcoal/50 text-sm">Loan portfolio health, collections, and cross-sell performance</p>
          </div>
          <div className="px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8">
            <div className="bg-[#0f1829] rounded-xl p-5 border border-white/10">
              {/* Top KPIs */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                {[
                  { label: 'Loan Book', value: '₹2,840Cr', change: '+8.2%', up: true },
                  { label: 'Collection Eff.', value: '87%', change: '+3%', up: true },
                  { label: 'Cross-sell Rate', value: '8.4%', change: '+2.1%', up: true },
                  { label: 'NPA (Gross)', value: '2.1%', change: '-0.4%', up: false },
                ]?.map((kpi, i) => (
                  <div key={i} className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <p className="text-white/40 text-[10px] uppercase tracking-wider mb-1">{kpi?.label}</p>
                    <p className="text-white font-bold text-lg leading-tight">{kpi?.value}</p>
                    <p className={`text-xs mt-0.5 font-medium ${kpi?.up ? 'text-emerald-400' : 'text-red-400'}`}>{kpi?.change}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Loan Origination Funnel */}
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <p className="text-white/50 text-xs uppercase tracking-wider mb-3">Loan Origination Funnel</p>
                  <div className="space-y-2">
                    {[
                      { stage: 'Applications', count: '1,240', pct: 100 },
                      { stage: 'Credit Check', count: '980', pct: 79 },
                      { stage: 'Approved', count: '720', pct: 58 },
                      { stage: 'Disbursed', count: '640', pct: 52 },
                    ]?.map((stage, i) => (
                      <div key={i}>
                        <div className="flex justify-between text-[10px] mb-0.5">
                          <span className="text-white/60">{stage?.stage}</span>
                          <span className="text-white/80 font-semibold">{stage?.count}</span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full rounded-full bg-gold/60" style={{ width: `${stage?.pct}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* NPA Vintage Cohort */}
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <p className="text-white/50 text-xs uppercase tracking-wider mb-3">NPA Vintage Cohort</p>
                  <svg viewBox="0 0 180 80" className="w-full h-16">
                    {[
                      { x: 10, h: 20, label: '2020' },
                      { x: 46, h: 32, label: '2021' },
                      { x: 82, h: 28, label: '2022' },
                      { x: 118, h: 18, label: '2023' },
                      { x: 154, h: 12, label: '2024' },
                    ]?.map((bar, i) => (
                      <g key={i}>
                        <rect x={bar?.x} y={80 - bar?.h} width="22" height={bar?.h} fill="#ef4444" opacity={0.4 + i * 0.05} rx="2" />
                        <text x={bar?.x + 11} y="78" textAnchor="middle" fill="#ffffff40" fontSize="7">{bar?.label}</text>
                      </g>
                    ))}
                  </svg>
                </div>

                {/* Collection Efficiency Gauge */}
                <div className="bg-white/5 rounded-lg p-4 border border-white/10 flex flex-col items-center justify-center">
                  <p className="text-white/50 text-xs uppercase tracking-wider mb-2">Collection Efficiency</p>
                  <svg viewBox="0 0 120 70" className="w-28 h-16">
                    <path d="M15,60 A45,45 0 0,1 105,60" fill="none" stroke="#ffffff10" strokeWidth="8" strokeLinecap="round" />
                    <path d="M15,60 A45,45 0 0,1 105,60" fill="none" stroke="#C5A572" strokeWidth="8" strokeLinecap="round"
                      strokeDasharray="141" strokeDashoffset="18" />
                    <text x="60" y="55" textAnchor="middle" fill="#C5A572" fontSize="14" fontWeight="bold">87%</text>
                    <text x="60" y="68" textAnchor="middle" fill="#ffffff50" fontSize="7">Target: 90%</text>
                  </svg>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-3">
                {['Loan Portfolio Quality','Collection Efficiency','Cross-Sell Conversion','Branch Profitability']?.map((kpi,i)=>(
                  <span key={i} className="text-xs text-charcoal/70 bg-cream border border-gray-200 rounded-full px-3 py-1">✓ {kpi}</span>
                ))}
              </div>
              <div className="flex gap-3">
                <button className="bg-navy hover:bg-navy/90 text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-all">View Demo</button>
                <button className="border-2 border-navy text-navy font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-navy/5 transition-all">Request Customization</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}