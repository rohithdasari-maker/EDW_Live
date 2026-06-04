"use client";

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FAQ {
  id: string;
  question: string;
  answer: string;
  icon: string;
}

const faqs: FAQ[] = [
  {
    id: 'faq_1',
    question: 'What if our data is too complex?',
    answer:
      `We've integrated legacy mainframes from the 1980s with modern SaaS apps. Our AI handles schema mapping automatically, regardless of complexity. We've worked with enterprises managing 200+ data sources across 40+ countries.`,
    icon: 'CubeIcon',
  },
  {
    id: 'faq_2',
    question: 'How long does deployment take?',
    answer:
      `30 days is our standard timeline. 67% of clients go live in under 25 days. This includes discovery, integration, testing, training, and full production deployment. We provide dedicated project management throughout.`,
    icon: 'ClockIcon',
  },
  {
    id: 'faq_3',
    question: 'What if we don\'t see ROI?',
    answer:
      `Money-back guarantee if you don't see measurable improvement in 90 days. Average client ROI: 340% in year one. We measure success by reduced manual work hours, faster reporting cycles, and data-driven decision velocity.`,
    icon: 'CurrencyEuroIcon',
  },
  {
    id: 'faq_4',
    question: 'Will this disrupt our operations?',
    answer:
      `Zero downtime deployment. We sync data in parallel with your existing systems, then cut over during a scheduled <1 hour maintenance window. Your team keeps working throughout the entire integration process.`,
    icon: 'ShieldCheckIcon',
  },
  {
    id: 'faq_5',
    question: 'What about data security?',
    answer:
      `Bank-level encryption (AES-256), SOC 2 Type II certified, GDPR and HIPAA compliant. On-premise deployment available for highly regulated industries. All data transfers use TLS 1.3. Regular third-party security audits.`,
    icon: 'LockClosedIcon',
  },
];

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-28 bg-muted px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-sm font-semibold text-secondary uppercase mb-4 block tracking-[1.5px]">
            Common Concerns
          </span>
          <h2 className="text-[28px] md:text-[40px] text-primary font-bold leading-[1.3] mb-6">
            Questions We<br />
            <span className="font-normal italic text-foreground/60">Always Answer</span>
          </h2>
          <p className="text-base md:text-lg text-foreground leading-[1.7] max-w-2xl mx-auto">
            Every concern addressed. No surprises. Complete transparency.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="bg-card rounded-2xl border border-border/20 card-shadow overflow-hidden transition-all"
            >
              <button
                onClick={() => toggleFAQ(faq.id)}
                className="w-full px-8 py-6 flex items-center justify-between gap-4 text-left hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary flex-shrink-0">
                    <Icon name={faq.icon as any} size={20} />
                  </div>
                  <h3 className="text-base md:text-lg font-semibold text-primary leading-[1.4]">
                    {faq.question}
                  </h3>
                </div>
                <div
                  className={`transform transition-transform duration-300 ${
                    openId === faq.id ? 'rotate-180' : ''
                  }`}
                >
                  <Icon
                    name="ChevronDownIcon"
                    size={24}
                    className="text-muted-foreground"
                  />
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openId === faq.id ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-8 pb-6 pt-2 pl-[88px]">
                  <p className="text-foreground text-base md:text-lg leading-[1.7]">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center bg-primary rounded-2xl p-12">
          <h3 className="text-[24px] md:text-[32px] text-white font-semibold leading-[1.4] mb-4">
            Still have questions?
          </h3>
          <p className="text-white/80 text-base md:text-lg leading-[1.7] mb-8 max-w-xl mx-auto">
            Book a 15-minute call with our solutions architect. No sales pitch, just answers.
          </p>
          <button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-10 py-5 text-sm font-semibold uppercase tracking-[1.5px] transition-all rounded-full inline-flex items-center gap-3 shadow-2xl hover:shadow-xl">
            <Icon name="PhoneIcon" size={16} />
            <span>Schedule Call</span>
          </button>
        </div>
      </div>
    </section>
  );
}