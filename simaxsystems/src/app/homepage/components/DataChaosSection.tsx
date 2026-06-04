import Icon from '@/components/ui/AppIcon';

interface ChaosScenario {
  id: string;
  icon: string;
  problem: string;
  cost: string;
  description: string;
}

const chaosScenarios: ChaosScenario[] = [
  {
    id: 'scenario_1',
    icon: 'DocumentDuplicateIcon',
    problem: 'Manual Data Reconciliation',
    cost: '€420K/year',
    description:
      'Your sales team manually exports 47 spreadsheets every Monday to create one report. 12 hours wasted per week.',
  },
  {
    id: 'scenario_2',
    icon: 'ExclamationTriangleIcon',
    problem: 'Financial Reporting Delays',
    cost: '€680K/year',
    description:
      'Finance can\'t reconcile Q3 numbers because ERP and CRM don\'t sync. Month-end close takes 18 days instead of 3.',
  },
  {
    id: 'scenario_3',
    icon: 'ChartBarIcon',
    problem: 'Marketing ROI Blindness',
    cost: '€180K/year',
    description:
      'Marketing spent €180K on a campaign with no ROI tracking because data lives in 6 different tools with no integration.',
  },
];

export default function DataChaosSection() {
  return (
    <section className="py-28 bg-muted px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-sm font-semibold text-secondary uppercase mb-4 block tracking-[1.5px]">
            The Problem
          </span>
          <h2 className="text-[28px] md:text-[40px] text-primary font-bold leading-[1.3] mb-6">
            The Cost of<br />
            <span className="font-normal italic text-foreground/60">Data Chaos</span>
          </h2>
          <p className="text-base md:text-lg text-foreground leading-[1.7] max-w-2xl mx-auto">
            73% of enterprise data is trapped in silos. Here's what that costs your business every single day.
          </p>
        </div>

        {/* Scenario Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {chaosScenarios.map((scenario) => (
            <div
              key={scenario.id}
              className="bg-card rounded-2xl p-10 border border-border/20 card-shadow hover:border-secondary/30 transition-all group"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-full bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary mb-6 group-hover:bg-secondary group-hover:text-secondary-foreground transition-all duration-500">
                <Icon name={scenario.icon as any} size={28} />
              </div>

              {/* Content */}
              <div>
                <h3 className="text-[24px] md:text-[32px] text-primary font-semibold leading-[1.4] mb-3">
                  {scenario.problem}
                </h3>
                <p className="text-foreground text-base md:text-lg leading-[1.7] mb-6">
                  {scenario.description}
                </p>

                {/* Cost Badge */}
                <div className="flex items-center justify-between pt-6 border-t border-border/20">
                  <div>
                    <div className="text-sm uppercase tracking-[1.5px] text-muted-foreground mb-1 font-semibold">
                      Annual Impact
                    </div>
                    <div className="text-2xl font-bold text-primary">
                      {scenario.cost}
                    </div>
                  </div>
                  <button className="text-secondary hover:text-primary transition-colors">
                    <span className="text-xs font-semibold uppercase tracking-[1.5px]">
                      Sound familiar?
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-foreground text-base md:text-lg leading-[1.7] mb-6">
            These scenarios cost the average enterprise <span className="font-bold text-primary">€2.4M annually</span>.
          </p>
          <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-4 rounded-full text-sm font-semibold uppercase tracking-[1.5px] transition-all shadow-lg hover:shadow-xl inline-flex items-center gap-3">
            <span>Calculate Your Data Chaos Cost</span>
            <Icon name="CalculatorIcon" size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}