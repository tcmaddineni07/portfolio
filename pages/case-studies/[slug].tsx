import Link from 'next/link';
import Layout from '@/components/Layout';
import { CaseStudy } from '@/components/CaseStudy';
import caseStudies, { CaseStudyData } from '@/data/caseStudies';

export async function getStaticPaths() {
  return {
    paths: caseStudies.map((item) => ({ params: { slug: item.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }: { params: { slug: string } }) {
  const caseStudy = caseStudies.find((item) => item.slug === params.slug);

  if (!caseStudy) {
    return { notFound: true };
  }

  return {
    props: {
      caseStudy,
    },
  };
}

export default function CaseStudyPage({ caseStudy }: { caseStudy: CaseStudyData }) {
  return (
    <Layout>
      <main className="font-body bg-background text-text-light min-h-screen py-20">
        <div className="container mx-auto px-6">
          <Link href="/case-studies" className="text-secondary hover:text-white mb-8 inline-block">
            ← Back to work
          </Link>
          <CaseStudy
            title={caseStudy.title}
            summary={caseStudy.summary}
            industry={caseStudy.industry}
            timeline={caseStudy.timeline}
            role={caseStudy.role}
            challenge={caseStudy.challenge}
            solution={caseStudy.solution}
            results={caseStudy.results}
            focus={caseStudy.focus}
            metrics={caseStudy.metrics}
          />
        </div>
      </main>
    </Layout>
  );
}
