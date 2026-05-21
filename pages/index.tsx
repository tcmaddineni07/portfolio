import { motion } from 'framer-motion';
import Link from 'next/link';
import Layout from '@/components/Layout';
import caseStudies from '@/data/caseStudies';

const skills = [
  { label: 'React / TypeScript', detail: '8+ years of enterprise front-end delivery' },
  { label: 'UI/UX Design', detail: 'Figma, wireframing, prototyping, interaction design' },
  { label: 'Azure Cloud', detail: 'App Services, Functions, AAD, Speech Services' },
  { label: 'AI / Conversational UX', detail: 'UneeQ, WebRTC, Speech, Agentic workflows' },
  { label: 'Accessibility', detail: 'WCAG 2.1 AA / Section 508 compliance' },
  { label: 'State & Data', detail: 'Redux, RTK Query, GraphQL, WebSocket' },
  { label: 'Design Tools', detail: 'Figma, Adobe XD, wireframes, user flows' },
  { label: 'CI/CD & DevOps', detail: 'Docker, Jenkins, GitHub Actions, Azure DevOps' },
];

export default function Home() {
  return (
    <Layout>
      <main className="font-body bg-background text-text-light min-h-screen">
        <section className="relative h-screen flex items-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#02040f] via-primary to-[#090c1c]" />
          <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top_left,_rgba(212,175,55,0.18),_transparent_20%),radial-gradient(circle_at_bottom_right,_rgba(0,229,192,0.18),_transparent_30%)]" />
          <div className="relative z-10 container mx-auto px-6 py-24">
            <div className="max-w-3xl">
              <motion.p
                className="text-sm uppercase tracking-[0.3em] text-secondary mb-4"
                animate={{ opacity: [0, 1] }}
                transition={{ duration: 1 }}
              >
                Senior UI/UX Engineer • React, Angular, Azure, AI
              </motion.p>
              <motion.h1
                className="text-5xl md:text-6xl font-heading text-white leading-tight mb-6"
                animate={{ y: [20, 0] }}
                transition={{ duration: 0.8 }}
              >
                Thrinath Maddineni
              </motion.h1>
              <motion.p
                className="text-xl md:text-2xl text-text-light max-w-2xl mb-8"
                animate={{ opacity: [0, 1] }}
                transition={{ duration: 1.2 }}
              >
                I build accessible, enterprise-grade UI/UX experiences for AI, fintech, healthcare, and telecom using React, TypeScript, Angular, Microsoft Azure, Figma, wireframing, and Adobe XD.
              </motion.p>
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 mb-10">
                {[
                  { label: '40%', value: 'API reduction' },
                  { label: '50%', value: 'Engagement boost' },
                  { label: '30%', value: 'Faster load times' },
                  { label: 'WCAG', value: '2.1 AA compliance' },
                ].map((item) => (
                  <div key={item.label} className="rounded-3xl border border-gray-800 bg-black/60 p-5">
                    <p className="text-3xl font-heading text-secondary">{item.label}</p>
                    <p className="text-sm text-text-light mt-2">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-secondary px-8 py-4 text-sm font-semibold text-black shadow-lg shadow-secondary/20 hover:bg-[#c4a734] transition">
                  Work with me
                </Link>
                <Link href="/case-studies" className="inline-flex items-center justify-center rounded-full border border-secondary px-8 py-4 text-sm font-semibold text-secondary hover:bg-white/10 transition">
                  View case studies
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 container mx-auto px-6">
          <div className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-secondary mb-2">Core expertise</p>
            <h2 className="text-4xl font-heading text-white">Skills & technology focus</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {skills.map((skill) => (
              <motion.div
                key={skill.label}
                className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 transition-transform transform will-change-transform hover:-translate-y-3 hover:scale-[1.01] hover:shadow-xl hover:shadow-secondary/30"
                whileHover={{ y: -6 }}
              >
                <h3 className="text-2xl font-heading text-secondary mb-3">{skill.label}</h3>
                <p className="text-text-light">{skill.detail}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="pb-20 container mx-auto px-6">
          <div className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-secondary mb-2">Featured work</p>
            <h2 className="text-4xl font-heading text-white">Recent case studies</h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {caseStudies.slice(0, 3).map((item) => (
              <Link
                key={item.slug}
                href={`/case-studies/${item.slug}`}
                className="group block rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 transition-transform transform hover:-translate-y-3 hover:scale-[1.01] hover:shadow-2xl hover:shadow-secondary/30"
              >
                <div className="mb-4 text-sm uppercase tracking-[0.3em] text-secondary">{item.industry}</div>
                <h3 className="text-2xl font-heading text-white mb-4">{item.title}</h3>
                <p className="text-text-light mb-6">{item.summary}</p>
                <div className="flex flex-wrap gap-2">
                  {item.focus.slice(0, 3).map((tech) => (
                    <span key={tech} className="rounded-full border border-secondary px-3 py-1 text-xs uppercase tracking-[0.2em] text-secondary">
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}
