import { ShieldCheckIcon, LockClosedIcon, DocumentCheckIcon, KeyIcon } from '@heroicons/react/24/outline';

interface Requirement {
  id: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
}

interface TechnologyTool {
  category: string;
  tools: string[];
}

const pharmaRequirements: Requirement[] = [
  {
    id: 'req_1',
    icon: DocumentCheckIcon,
    title: 'Complete Audit Trails',
    description: 'Every data transaction logged with timestamp, user, and change history for regulatory compliance.'
  },
  {
    id: 'req_2',
    icon: KeyIcon,
    title: 'Role-Based Access Control',
    description: 'Granular permissions ensuring only authorized personnel access sensitive pharmaceutical data.'
  },
  {
    id: 'req_3',
    icon: LockClosedIcon,
    title: 'Enterprise Encryption',
    description: 'AES-256 encryption for data at rest and TLS 1.3 for data in transit across all systems.'
  },
  {
    id: 'req_4',
    icon: ShieldCheckIcon,
    title: 'Regulatory Compliance',
    description: 'Architecture aligned with FDA 21 CFR Part 11, EU GMP Annex 11, and data integrity guidelines.'
  }
];

const technologyStack: TechnologyTool[] = [
  {
    category: 'Secure Cloud Platforms',
    tools: ['AWS GovCloud', 'Azure Government', 'Google Cloud Healthcare API']
  },
  {
    category: 'Enterprise Data Warehouses',
    tools: ['Snowflake (Healthcare Edition)', 'Amazon Redshift', 'Azure Synapse Analytics']
  },
  {
    category: 'ETL & Integration Tools',
    tools: ['Informatica', 'Talend', 'Azure Data Factory', 'AWS Glue']
  },
  {
    category: 'BI & Analytics Platforms',
    tools: ['Tableau', 'Power BI', 'Qlik Sense', 'Looker']
  },
  {
    category: 'Governance & Security',
    tools: ['Collibra', 'Alation', 'Varonis', 'Imperva']
  }
];

export default function TechnologyStackSection() {
  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-white px-4 sm:px-6 lg:px-8 xl:px-12 w-full">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-navy text-2xl sm:text-3xl md:text-4xl xl:text-[3rem] leading-[1.2] font-bold mb-6">
            Compliance-Ready <span className="italic">Architecture</span>
          </h2>
          <p className="text-charcoal text-lg leading-[1.7] max-w-3xl mx-auto">
            Pharmaceutical-specific data requirements built into every layer of the technology stack.
          </p>
        </div>

        {/* Pharma-Specific Requirements */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pharmaRequirements.map((req) => {
            const IconComponent = req.icon;
            return (
              <div
                key={req.id}
                className="bg-cream rounded-xl p-6 border border-gray-200 hover:border-gold transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mb-4">
                  <IconComponent className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-serif text-navy text-lg font-bold mb-2">{req.title}</h3>
                <p className="text-charcoal text-sm leading-[1.6]">{req.description}</p>
              </div>
            );
          })}
        </div>

        {/* Technology Stack Overview */}
        <div className="max-w-5xl mx-auto mb-12">
          <h3 className="font-serif text-navy text-2xl md:text-3xl font-bold text-center mb-10">
            Recommended Technology Tools
          </h3>
          <div className="bg-cream rounded-2xl p-8 md:p-10 border border-gray-200">
            <div className="space-y-6">
              {technologyStack.map((stack, index) => (
                <div key={index} className="pb-6 border-b border-gray-300 last:border-b-0 last:pb-0">
                  <h4 className="font-serif text-navy text-lg font-bold mb-3">{stack.category}</h4>
                  <div className="flex flex-wrap gap-3">
                    {stack.tools.map((tool, toolIndex) => (
                      <span
                        key={toolIndex}
                        className="bg-white px-4 py-2 rounded-lg text-charcoal text-sm font-medium border border-gray-200 hover:border-gold transition-colors"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Partner Logos Placeholder */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-navy to-navy/90 rounded-2xl p-8 md:p-10 shadow-xl text-center">
            <h3 className="font-serif text-white text-2xl md:text-3xl font-bold mb-6">
              Trusted Technology Partners
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {['AWS', 'Microsoft Azure', 'Snowflake', 'Informatica', 'Tableau', 'Collibra', 'Google Cloud', 'Power BI'].map((partner, index) => (
                <div
                  key={index}
                  className="bg-white/10 border border-white/20 rounded-lg p-6 flex items-center justify-center hover:bg-white/20 transition-all"
                >
                  <span className="text-white font-semibold text-sm">{partner}</span>
                </div>
              ))}
            </div>
            <p className="text-white/70 text-sm mt-8">
              Technology selection driven by performance, scalability, regulatory compliance, and long-term sustainability.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}