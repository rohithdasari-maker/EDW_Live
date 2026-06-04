import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import Link from 'next/link';

const industries = [
  { name: 'Pharmaceutical', slug: 'pharmaceutical' },
  { name: 'Retail & Restaurant Chains', slug: 'retail' },
  { name: 'Financial Services', slug: 'financial-services' },
  { name: 'Logistics & Supply Chain', slug: 'logistics' },
  { name: 'Manufacturing', slug: 'manufacturing' },
  { name: 'Healthcare', slug: 'healthcare' },
  { name: 'Oil & Gas', slug: 'oil-gas' },
  { name: 'Energy & Utilities', slug: 'energy-utilities' },
  { name: 'Telecommunications', slug: 'telecommunications' },
  { name: 'CPG / FMCG', slug: 'cpg-fmcg' },
  { name: 'Hospitality & Travel', slug: 'hospitality-travel' },
  { name: 'Insurance', slug: 'insurance' },
  { name: 'Transportation', slug: 'transportation' },
  { name: 'Education', slug: 'education' },
  { name: 'Market Research', slug: 'market-research' },
  { name: 'Technology', slug: 'technology' },
];

export default function IndustriesPage() {
  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden bg-white">
      <Header />

      <section className="pt-24 pb-12 px-4 sm:pt-28 sm:pb-16 sm:px-6 md:px-12">
        <div className="max-w-7xl mx-auto w-full min-w-0">
          <div className="mb-8 sm:mb-10">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#1B2845]">
              Industries
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#1B2845]/80 max-w-2xl">
              Explore how Simax Systems designs enterprise data warehousing
              solutions tailored to your industry.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group rounded-xl border border-slate-200 bg-white p-6 hover:border-[#C5A572]/60 hover:shadow-md transition"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-lg font-semibold text-[#1B2845] group-hover:text-[#C5A572] transition-colors">
                      {industry.name}
                    </div>
                    <div className="mt-1 text-sm text-slate-600">
                      View industry solution →
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

