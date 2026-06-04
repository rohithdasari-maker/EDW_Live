export default function FinalCTASection() {
  return (
    <section className="py-24 bg-[#F8F6F3] px-4 sm:px-6 lg:px-8 xl:px-12 relative overflow-hidden">
      {/* Subtle background accents */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gold/8 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-navy/5 rounded-full blur-2xl pointer-events-none"></div>
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="font-serif text-navy text-[36px] md:text-[44px] leading-[1.2] font-bold mb-4">
            Ready to Transform Your Financial Data{' '}
            <span className="italic text-gold">Architecture?</span>
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-6 opacity-60"></div>
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column - CTA */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 md:p-10 shadow-sm">
            <h3 className="font-serif text-navy text-xl font-bold mb-2">
              Schedule a financial services-specific assessment call.
            </h3>
            <p className="text-charcoal/60 text-sm mb-6">We'll discuss:</p>
            <ul className="space-y-3 mb-8">
              {[
                'Your customer 360 and cross-sell challenges',
                'Fraud detection and risk management gaps',
                'Regulatory compliance automation needs',
                'Expected ROI for your institution size',
              ]?.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-gold font-bold text-base mt-0.5 flex-shrink-0">✓</span>
                  <span className="text-charcoal text-sm">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-charcoal/40 text-xs mb-6 italic">30 minutes. Zero commitment.</p>
            <button className="w-full bg-navy hover:bg-navy/90 text-white font-bold text-base px-8 py-4 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg hover:scale-[1.02]">
              Schedule Financial Services Assessment →
            </button>
          </div>

          {/* Right Column - Contact */}
          <div className="bg-navy border border-navy rounded-2xl p-8 md:p-10 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-0.5 bg-gold"></div>
                <h3 className="font-serif text-gold text-lg font-bold tracking-wide uppercase">Direct Contact</h3>
              </div>
              <div className="space-y-6">
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-widest mb-1.5">Email</p>
                  <p className="text-white text-base font-medium">contact@simaxsystems.com</p>
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-widest mb-1.5">Phone</p>
                  <p className="text-white text-base font-medium">xxx</p>
                </div>
                <div className="pt-5 border-t border-white/10">
                  <p className="text-white/60 text-sm">
                    <span className="text-gold font-semibold">Response time:</span> Within 24 business hours
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-gold animate-pulse"></div>
                <p className="text-white/40 text-xs">Available for new financial services engagements</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}