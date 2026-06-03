import Link from 'next/link';
import Layout from '@/components/Layout';
import caseStudies from '@/data/caseStudies';

export default function CaseStudies() {
  return (
    <Layout>
      <main className="font-body bg-background text-text-light min-h-screen py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <header className="mb-10 sm:mb-14 text-center">
            <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-secondary mb-2 sm:mb-3">Work</p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading text-white">Case Studies</h1>
            <p className="text-sm sm:text-base text-text-light max-w-2xl mx-auto mt-3 sm:mt-4">
              Enterprise UI, accessibility-first experiences, and cloud-native products delivered for T-Mobile, NJ Health, Barclays, and more.
            </p>
          </header>

          <div className="grid gap-4 sm:gap-6 md:gap-8 grid-cols-1 md:grid-cols-2">
            {caseStudies.map((item) => (
              <Link
                key={item.slug}
                href={`/case-studies/${item.slug}`}
                className="group block rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 transition-transform transform hover:-translate-y-3 hover:scale-[1.01] hover:shadow-2xl hover:shadow-secondary/30"
              >
                <div className="mb-3 text-sm uppercase tracking-[0.3em] text-secondary">{item.industry}</div>
                <h2 className="text-3xl font-heading text-white mb-4">{item.title}</h2>
                <p className="text-text-light mb-6">{item.summary}</p>
                <div className="flex flex-wrap gap-2">
                  {item.focus.map((tag) => (
                    <span key={tag} className="rounded-full border border-secondary px-3 py-1 text-xs uppercase tracking-[0.2em] text-secondary">
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
}
