import { PhoneIcon, EnvelopeIcon, ClockIcon, SparklesIcon } from '@heroicons/react/24/outline';

const discussionPoints = [
  'Batch tracking and traceability challenges',
  'Regulatory compliance gaps and audit readiness',
  'Distributor visibility and performance issues',
  'Expected ROI and implementation timeline'
];

export default function FinalCTASection() {
  return (
    <section className="relative py-24 bg-navy px-4 sm:px-6 lg:px-8 xl:px-12 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gold/8 rounded-full blur-3xl"></div>
      </div>

      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(#C5A572 1px, transparent 1px), linear-gradient(90deg, #C5A572 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gold/10 px-4 py-2 rounded-full mb-6">
            <SparklesIcon className="w-5 h-5 text-gold" />
            <span className="text-gold text-sm font-semibold uppercase tracking-wider">Let's Get Started</span>
          </div>
          <h2 className="font-serif text-white text-[36px] md:text-[48px] leading-[1.2] font-bold mb-6">
            Ready to Transform Your <span className="italic text-gold">Pharma Data?</span>
          </h2>
          <p className="text-white/80 text-lg leading-[1.7] max-w-3xl mx-auto">
            Schedule a 30-minute pharma assessment call with our EDW specialists. We'll discuss your specific challenges and outline a clear path forward.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Discussion Points */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 md:p-10 border border-gold/20 shadow-2xl">
            <h3 className="text-white text-2xl font-bold mb-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                <span className="text-gold text-xl">✓</span>
              </div>
              What We'll Discuss:
            </h3>
            <ul className="space-y-4">
              {discussionPoints?.map((point, index) => (
                <li key={index} className="flex items-start gap-4 group">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 mt-1 group-hover:bg-gold/20 transition-colors">
                    <span className="text-gold text-sm font-bold">{index + 1}</span>
                  </div>
                  <span className="text-white/90 text-base leading-[1.6] pt-1">{point}</span>
                </li>
              ))}
            </ul>

            {/* Trust Badge */}
            <div className="mt-8 pt-8 border-t border-white/10">
              <p className="text-white/70 text-sm leading-[1.6] flex items-start gap-2">
                <span className="text-gold flex-shrink-0 mt-0.5">🔒</span>
                <span>30 minutes. Zero commitment. Your data challenges discussed in complete confidence.</span>
              </p>
            </div>
          </div>

          {/* Right Column - Contact Details */}
          <div>
            {/* CTA Button - Prominent */}
            <div className="bg-gradient-to-br from-gold to-gold/80 rounded-2xl p-8 md:p-10 shadow-2xl mb-6 text-center">
              <h3 className="text-navy text-xl font-bold mb-4">Ready to Begin?</h3>
              <button className="w-full bg-navy hover:bg-navy/90 text-white font-bold text-lg px-10 py-5 rounded-lg transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105">
                Schedule Pharma Assessment
              </button>
            </div>

            {/* Contact Cards */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 md:p-10 border border-white/10 shadow-2xl">
              <h3 className="text-white text-xl font-bold mb-6 text-center">
                Or Contact Us Directly
              </h3>

              <div className="space-y-4">
                {/* Email */}
                <div className="flex items-start gap-4 bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                    <EnvelopeIcon className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <div className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-1">
                      Email
                    </div>
                    <a href="mailto:contact@simaxsystems.com" className="text-white text-base font-medium hover:text-gold transition-colors">
                      contact@simaxsystems.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4 bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                    <PhoneIcon className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <div className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-1">
                      Phone
                    </div>
                    <a href="tel:+917893066401" className="text-white text-base font-medium hover:text-gold transition-colors">
                      +91 7893 066 401
                    </a>
                  </div>
                </div>

                {/* Response Time */}
                <div className="flex items-start gap-4 bg-white/5 rounded-xl p-4">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <ClockIcon className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <div className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-1">
                      Response Time
                    </div>
                    <p className="text-white text-base font-medium">
                      Within 4 business hours
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}