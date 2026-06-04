import Icon from '@/components/ui/AppIcon';

interface Integration {
  id: string;
  name: string;
  category: string;
}

const integrations: Integration[] = [
  { id: 'int_salesforce', name: 'Salesforce', category: 'CRM' },
  { id: 'int_sap', name: 'SAP', category: 'ERP' },
  { id: 'int_oracle', name: 'Oracle', category: 'Database' },
  { id: 'int_microsoft', name: 'Microsoft', category: 'Suite' },
  { id: 'int_aws', name: 'AWS', category: 'Cloud' },
  { id: 'int_azure', name: 'Azure', category: 'Cloud' },
  { id: 'int_gcp', name: 'Google Cloud', category: 'Cloud' },
  { id: 'int_snowflake', name: 'Snowflake', category: 'Data' },
  { id: 'int_tableau', name: 'Tableau', category: 'BI' },
  { id: 'int_powerbi', name: 'Power BI', category: 'BI' },
  { id: 'int_servicenow', name: 'ServiceNow', category: 'ITSM' },
  { id: 'int_workday', name: 'Workday', category: 'HR' },
];

interface SecurityBadge {
  id: string;
  name: string;
  icon: string;
  verified: boolean;
}

const securityBadges: SecurityBadge[] = [
  { id: 'cert_soc2', name: 'SOC 2 Type II', icon: 'ShieldCheckIcon', verified: true },
  { id: 'cert_gdpr', name: 'GDPR Compliant', icon: 'LockClosedIcon', verified: true },
  { id: 'cert_iso', name: 'ISO 27001', icon: 'DocumentCheckIcon', verified: true },
  { id: 'cert_hipaa', name: 'HIPAA Ready', icon: 'HeartIcon', verified: true },
];

interface PerformanceMetric {
  id: string;
  value: string;
  label: string;
  icon: string;
}

const performanceMetrics: PerformanceMetric[] = [
  { id: 'perf_uptime', value: '99.99%', label: 'Uptime SLA', icon: 'ServerIcon' },
  { id: 'perf_latency', value: '<100ms', label: 'Query Latency', icon: 'BoltIcon' },
  { id: 'perf_volume', value: '10M+', label: 'Records/Day', icon: 'ChartBarIcon' },
  { id: 'perf_sync', value: 'Real-Time', label: 'Data Sync', icon: 'ArrowPathIcon' },
];

export default function TechnologySection() {
  return (
    <section className="py-28 bg-muted px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-sm font-semibold text-secondary uppercase mb-4 block tracking-[1.5px]">
            Technology Foundation
          </span>
          <h2 className="text-[28px] md:text-[40px] text-primary font-bold leading-[1.3] mb-6">
            Built for<br />
            <span className="font-normal italic text-foreground/60">Enterprise Scale</span>
          </h2>
          <p className="text-base md:text-lg text-foreground leading-[1.7] max-w-2xl mx-auto">
            Cloud-agnostic architecture with 200+ pre-built connectors, bank-level security, and guaranteed performance.
          </p>
        </div>

        {/* Architecture Diagram Visual */}
        <div className="bg-card rounded-2xl p-10 md:p-16 border border-border/20 shadow-lg mb-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Data Sources */}
            <div className="flex flex-col gap-4 w-full md:w-1/3">
              <div className="text-sm font-semibold uppercase tracking-[1.5px] text-muted-foreground mb-2">
                Data Sources
              </div>
              {['ERP Systems', 'CRM Platforms', 'Cloud Storage', 'Legacy DBs'].map((source, index) => (
                <div
                  key={`source-${index}`}
                  className="bg-muted rounded-lg p-4 border border-border/20 text-base font-normal text-foreground flex items-center gap-3"
                >
                  <Icon name="CircleStackIcon" size={16} className="text-accent" />
                  {source}
                </div>
              ))}
            </div>

            {/* Simax Layer */}
            <div className="flex flex-col items-center w-full md:w-1/3">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-secondary/20 to-accent/20 border-4 border-secondary flex items-center justify-center mb-4 animate-pulse-glow">
                <div className="text-center">
                  <Icon name="CubeTransparentIcon" size={40} className="text-secondary mx-auto mb-2" />
                  <div className="text-xs font-bold text-primary">SIMAX</div>
                </div>
              </div>
              <div className="text-sm text-center text-muted-foreground max-w-xs leading-[1.5]">
                Unified data layer with real-time sync, AI transformation, and intelligent routing
              </div>
            </div>

            {/* Business Apps */}
            <div className="flex flex-col gap-4 w-full md:w-1/3">
              <div className="text-sm font-semibold uppercase tracking-[1.5px] text-muted-foreground mb-2 text-right">
                Business Apps
              </div>
              {['Analytics', 'Dashboards', 'Reports', 'APIs'].map((app, index) => (
                <div
                  key={`app-${index}`}
                  className="bg-muted rounded-lg p-4 border border-border/20 text-base font-normal text-foreground flex items-center gap-3 justify-end"
                >
                  {app}
                  <Icon name="ChartPieIcon" size={16} className="text-accent" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Integration Logos Wall */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h3 className="text-[24px] md:text-[32px] text-primary font-semibold leading-[1.4] mb-2">
              200+ Pre-Built Integrations
            </h3>
            <p className="text-foreground text-sm md:text-base leading-[1.6]">
              Connect instantly with the platforms you already use
            </p>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {integrations.map((integration) => (
              <div
                key={integration.id}
                className="bg-card rounded-xl p-6 border border-border/20 card-shadow hover:border-secondary/30 transition-all group cursor-pointer"
              >
                <div className="text-center">
                  <div className="text-lg font-semibold text-foreground/40 group-hover:text-secondary transition-colors mb-1">
                    {integration.name}
                  </div>
                  <div className="text-sm uppercase text-muted-foreground tracking-[1.5px]">
                    {integration.category}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button className="text-xs font-semibold uppercase tracking-[1.5px] text-primary hover:text-secondary transition-colors inline-flex items-center gap-2">
              View All Integrations
              <Icon name="ArrowRightIcon" size={14} />
            </button>
          </div>
        </div>

        {/* Security Badges */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h3 className="text-[24px] md:text-[32px] text-primary font-semibold leading-[1.4] mb-2">
              Enterprise-Grade Security
            </h3>
            <p className="text-foreground text-sm md:text-base leading-[1.6]">
              Bank-level encryption with industry-leading certifications
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {securityBadges.map((badge) => (
              <div
                key={badge.id}
                className="bg-card rounded-2xl px-8 py-6 border border-border/20 shadow-sm flex items-center gap-4 hover:border-success/30 transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-success/10 border border-success/20 flex items-center justify-center text-success">
                  <Icon name={badge.icon as any} size={20} />
                </div>
                <div>
                  <div className="text-base font-semibold text-primary">{badge.name}</div>
                  <div className="text-sm uppercase text-success flex items-center gap-1 tracking-[1.5px]">
                    <Icon name="CheckCircleIcon" size={12} />
                    Verified
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {performanceMetrics.map((metric) => (
            <div
              key={metric.id}
              className="bg-card rounded-2xl p-6 border border-border/20 card-shadow text-center"
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mx-auto mb-4">
                <Icon name={metric.icon as any} size={24} />
              </div>
              <div className="text-3xl font-bold text-primary mb-1 leading-[1.4]">
                {metric.value}
              </div>
              <div className="text-sm uppercase tracking-[1.5px] text-muted-foreground">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        {/* API Documentation CTA */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-col md:flex-row items-center gap-4">
            <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-4 rounded-full text-sm font-semibold uppercase tracking-[1.5px] transition-all shadow-lg hover:shadow-xl inline-flex items-center gap-3">
              <Icon name="CodeBracketIcon" size={16} />
              <span>API Documentation</span>
            </button>
            <button className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-10 py-4 rounded-full text-sm font-semibold uppercase tracking-[1.5px] transition-all">
              Download Whitepaper
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}