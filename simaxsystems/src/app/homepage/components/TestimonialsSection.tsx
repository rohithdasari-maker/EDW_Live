import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  title: string;
  company: string;
  image: string;
  alt: string;
}

const testimonials: Testimonial[] = [
{
  id: 'testimonial_1',
  quote:
  'We unified 23 data sources in 28 days. First time in 5 years our executive dashboard showed real-time data. The ROI was immediate.',
  author: 'Sarah Chen',
  title: 'Chief Data Officer',
  company: 'GlobalTech Industries',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1fbaa900e-1767459288239.png",
  alt: 'Professional woman in business attire standing in modern office with confident expression'
},
{
  id: 'testimonial_2',
  quote:
  'Their API-first approach meant zero disruption to our existing systems. Integration took 3 weeks, not 3 months. Our CTO team was impressed.',
  author: 'Marcus Rodriguez',
  title: 'Chief Technology Officer',
  company: 'FinanceHub',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1c4cdf68d-1763294558723.png",
  alt: 'Professional man in business suit smiling in corporate office environment'
}];


interface Metric {
  id: string;
  value: string;
  label: string;
}

const metrics: Metric[] = [
{ id: 'metric_clients', value: '500+', label: 'Enterprise Clients' },
{ id: 'metric_retention', value: '94%', label: 'Customer Retention' },
{ id: 'metric_rating', value: '4.8/5', label: 'G2 Rating (Enterprise)' },
{ id: 'metric_value', value: '€127M', label: 'Data Value Unlocked' }];


interface TrustBadge {
  id: string;
  name: string;
  description: string;
}

const trustBadges: TrustBadge[] = [
{ id: 'badge_gartner', name: 'Gartner', description: 'Cool Vendor 2025' },
{ id: 'badge_forrester', name: 'Forrester', description: 'Wave Leader' },
{ id: 'badge_inc', name: 'Inc. 5000', description: 'Fastest Growing' }];


export default function TestimonialsSection() {
  return (
    <section className="py-28 bg-background px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-sm font-semibold text-secondary uppercase mb-4 block tracking-[1.5px]">
            Client Success
          </span>
          <h2 className="text-[28px] md:text-[40px] text-primary font-bold leading-[1.3] mb-6">
            Why Decision-Makers<br />
            <span className="font-normal italic text-foreground/60">Choose Simax</span>
          </h2>
          <p className="text-base md:text-lg text-foreground leading-[1.7] max-w-2xl mx-auto">
            Join 500+ enterprises who transformed their data chaos into competitive advantage.
          </p>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {metrics.map((metric) =>
          <div
            key={metric.id}
            className="bg-card rounded-2xl p-8 border border-border/20 card-shadow text-center">
            
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2 leading-[1.4]">
                {metric.value}
              </div>
              <div className="text-sm uppercase tracking-[1.5px] text-muted-foreground">
                {metric.label}
              </div>
            </div>
          )}
        </div>

        {/* Featured Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {testimonials.map((testimonial) =>
          <div
            key={testimonial.id}
            className="bg-card rounded-2xl p-10 border border-border/20 card-shadow">
            
              {/* Quote Icon */}
              <div className="w-12 h-12 rounded-full bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary mb-6">
                <Icon name="ChatBubbleLeftRightIcon" size={24} />
              </div>

              {/* Quote */}
              <blockquote className="text-base md:text-lg text-foreground leading-[1.7] mb-8 font-normal">
                "{testimonial.quote}"
              </blockquote>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-border/20">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-secondary/20">
                  <AppImage
                  src={testimonial.image}
                  alt={testimonial.alt}
                  className="w-full h-full object-cover" />
                
                </div>
                <div>
                  <div className="text-base font-semibold text-primary">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-muted-foreground leading-[1.5]">
                    {testimonial.title}
                  </div>
                  <div className="text-sm text-accent font-medium">
                    {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Trust Badges */}
        <div className="text-center">
          <div className="text-sm font-semibold uppercase tracking-[1.5px] text-muted-foreground mb-8">
            As Featured In
          </div>
          <div className="flex flex-wrap justify-center items-center gap-12">
            {trustBadges.map((badge) =>
            <div
              key={badge.id}
              className="text-center group cursor-pointer">
              
                <div className="text-2xl font-semibold text-foreground/30 group-hover:text-secondary transition-colors mb-1">
                  {badge.name}
                </div>
                <div className="text-sm uppercase text-muted-foreground tracking-[1.5px]">
                  {badge.description}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-10 py-5 text-sm font-semibold uppercase tracking-[1.5px] transition-all rounded-full flex items-center justify-center gap-3 shadow-2xl hover:shadow-xl mx-auto">
            <span>Read Customer Stories</span>
            <Icon name="ArrowRightIcon" size={16} />
          </button>
        </div>
      </div>
    </section>);

}