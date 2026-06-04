import Icon from '@/components/ui/AppIcon';

export default function FinalCTASection() {
  return (
    <section className="py-28 bg-primary px-6 md:px-12 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulance type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')]"></div>

      {/* Glow Effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-secondary/20 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-[150px] translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Main Headline */}
        <h2 className="text-[28px] md:text-[40px] text-white font-bold leading-[1.3] mb-6">
          Ready to End<br />
          <span className="font-normal italic opacity-90">Data Chaos?</span>
        </h2>

        {/* Supporting Text */}
        <p className="text-white/80 text-base md:text-lg leading-[1.7] mb-12 max-w-2xl mx-auto">
          Join 500+ enterprises who unified their data with Simax. See your solution in 15 minutes.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-12 py-6 text-base font-semibold uppercase tracking-[1.5px] transition-all rounded-full flex items-center justify-center gap-3 shadow-2xl hover:shadow-xl">
            <Icon name="CalendarIcon" size={20} />
            <span>Book Demo</span>
          </button>
          <button className="border-2 border-white text-white hover:bg-white hover:text-primary px-12 py-6 text-base font-semibold uppercase tracking-[1.5px] transition-all rounded-full flex items-center justify-center gap-3">
            <Icon name="CalculatorIcon" size={20} />
            <span>Calculate ROI</span>
          </button>
        </div>

        {/* Trust Elements */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-white/70 text-sm leading-[1.5]">
          <div className="flex items-center gap-2">
            <Icon name="CheckCircleIcon" size={16} className="text-secondary" />
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="ClockIcon" size={16} className="text-secondary" />
            <span>15-minute demo</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="ShieldCheckIcon" size={16} className="text-secondary" />
            <span>30-day pilot program</span>
          </div>
        </div>
      </div>
    </section>
  );
}