import Icon from '@/components/ui/AppIcon';


interface MethodologyStep {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: string;
}

const methodologySteps: MethodologyStep[] = [
  {
    id: 'step_1',
    number: '01',
    title: 'Automated Discovery',
    description: 'AI scans your tech stack in 48 hours, maps all data sources, identifies integration points automatically.',
    icon: 'MagnifyingGlassIcon',
  },
  {
    id: 'step_2',
    number: '02',
    title: 'Smart Integration',
    description: 'Pre-built connectors + custom APIs deploy with zero downtime. Your systems keep running.',
    icon: 'LinkIcon',
  },
  {
    id: 'step_3',
    number: '03',
    title: 'Real-Time Unification',
    description: 'Live data sync with conflict resolution, version control, and audit trails across all sources.',
    icon: 'ArrowPathIcon',
  },
  {
    id: 'step_4',
    number: '04',
    title: 'AI-Powered Insights',
    description: 'Automated dashboards, anomaly detection, predictive analytics. Intelligence, not just integration.',
    icon: 'SparklesIcon',
  },
];

export default function SolutionSection() {
  return (
    <section className="py-28 bg-background px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 border-b border-border/20 pb-8">
          <div>
            <span className="text-sm font-semibold text-secondary uppercase mb-4 block tracking-[1.5px]">
              Our Methodology
            </span>
            <h2 className="text-[28px] md:text-[40px] text-primary font-bold leading-[1.3]">
              How Simax<br />
              <span className="font-normal italic text-foreground/60">Solves This</span>
            </h2>
          </div>
          <div>
            <button className="text-xs font-semibold uppercase tracking-[1.5px] text-primary border-b-2 border-secondary hover:border-primary pb-1 transition-all inline-flex items-center gap-2">
              Watch Demo Video
              <Icon name="PlayIcon" size={14} />
            </button>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[340px]">
          {/* Large Card - Methodology Visual */}
          <div className="md:col-span-2 row-span-1 bg-primary rounded-2xl p-10 border border-primary shadow-lg relative overflow-hidden group">
            <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')]"></div>
            
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div className="w-12 h-12 rounded-full bg-secondary/20 border border-secondary/30 flex items-center justify-center text-secondary mb-6">
                <Icon name="CubeTransparentIcon" size={24} />
              </div>
              
              <div>
                <h3 className="text-[20px] md:text-[24px] text-white font-semibold leading-[1.4] mb-3">
                  The Simax Methodology
                </h3>
                <p className="text-white/80 text-base md:text-lg leading-[1.7] max-w-md mb-6">
                  Four integrated phases that transform data chaos into unified intelligence in 30 days.
                </p>

                {/* Methodology Steps - Horizontal Timeline */}
                <div className="flex gap-4 overflow-x-auto no-scrollbar">
                  {methodologySteps.map((step, index) => (
                    <div key={step.id} className="flex-shrink-0 w-32">
                      <div className="text-xs text-secondary font-semibold mb-1">{step.number}</div>
                      <div className="text-sm text-white font-medium mb-1">{step.title}</div>
                      <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-secondary rounded-full transition-all duration-1000"
                          style={{ width: `${(index + 1) * 25}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Medium Card - 200+ Connectors */}
          <div className="md:col-span-1 row-span-2 bg-card rounded-2xl p-8 border border-border/20 card-shadow flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-full bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary mb-6">
                <Icon name="CircleStackIcon" size={24} />
              </div>
              <h3 className="text-[20px] md:text-[24px] text-primary font-semibold leading-[1.4] mb-3">
                200+ Pre-Built Connectors
              </h3>
              <p className="text-foreground text-sm md:text-base leading-[1.6] mb-6">
                Instant integration with Salesforce, SAP, Oracle, Microsoft, and 196 more enterprise platforms.
              </p>
            </div>

            {/* Logo Grid */}
            <div className="grid grid-cols-3 gap-4">
              {['Salesforce', 'SAP', 'Oracle', 'Microsoft', 'AWS', 'Google'].map((platform) => (
                <div
                  key={platform}
                  className="aspect-square bg-muted rounded-lg flex items-center justify-center text-xs font-bold text-muted-foreground hover:bg-secondary/10 hover:text-secondary transition-all"
                >
                  {platform.slice(0, 3)}
                </div>
              ))}
            </div>
          </div>

          {/* Medium Card - AI Integration */}
          <div className="md:col-span-1 bg-card rounded-2xl p-8 border border-border/20 card-shadow hover:border-secondary/30 transition-all">
            <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-6">
              <Icon name="CpuChipIcon" size={24} />
            </div>
            <h3 className="text-[20px] md:text-[24px] text-primary font-semibold leading-[1.4] mb-3">
              AI Integration Engine
            </h3>
            <p className="text-foreground text-sm md:text-base leading-[1.6] mb-4">
              Automated schema mapping, conflict resolution, and data transformation.
            </p>
            <div className="flex items-center gap-2 text-xs text-accent font-semibold">
              <span>99.7% Accuracy</span>
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse-glow"></div>
            </div>
          </div>

          {/* Small Card - 30-Day Deployment */}
          <div className="md:col-span-1 bg-secondary/10 rounded-2xl p-8 border border-secondary/20 card-shadow hover:bg-secondary/20 transition-all group">
            <div className="w-12 h-12 rounded-full bg-secondary/20 border border-secondary/30 flex items-center justify-center text-secondary mb-6 group-hover:bg-secondary group-hover:text-secondary-foreground transition-all">
              <Icon name="ClockIcon" size={24} />
            </div>
            <h3 className="text-[20px] md:text-[24px] text-primary font-semibold leading-[1.4] mb-3">
              30-Day Deployment
            </h3>
            <p className="text-foreground text-sm md:text-base leading-[1.6]">
              From discovery to production. 67% of clients go live in under 25 days.
            </p>
          </div>

          {/* Small Card - Zero Downtime */}
          <div className="md:col-span-1 bg-card rounded-2xl p-8 border border-border/20 card-shadow hover:border-success/30 transition-all">
            <div className="w-12 h-12 rounded-full bg-success/10 border border-success/20 flex items-center justify-center text-success mb-6">
              <Icon name="ShieldCheckIcon" size={24} />
            </div>
            <h3 className="text-[20px] md:text-[24px] text-primary font-semibold leading-[1.4] mb-3">
              Zero Downtime
            </h3>
            <p className="text-foreground text-sm md:text-base leading-[1.6]">
              Parallel sync, then cutover in &lt;1 hour maintenance window.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}