export default function DecisionGuideIntro() {
  return (
    <section className="bg-white py-12 sm:py-16 md:py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto text-left md:text-center">
        {/* Headline */}
        <h2 className="font-serif text-navy text-[24px] sm:text-[32px] md:text-[40px] lg:text-[48px] leading-[1.2] font-normal mb-4 sm:mb-6">
          Which Engagement Model <span className="italic">Fits Your Situation?</span>
        </h2>

        {/* Introduction */}
        <p className="text-charcoal text-[15px] sm:text-base md:text-lg lg:text-xl leading-relaxed">
          Follow our guided decision path to understand which Simax engagement model is best based on your current readiness, approvals, and goals.
        </p>
      </div>
    </section>
  );
}