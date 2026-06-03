import { motion } from 'framer-motion';

type Props = {
  title: string;
  summary: string;
  industry: string;
  timeline: string;
  role: string;
  challenge: string;
  solution: string;
  results: string[];
  focus: string[];
  metrics: string[];
};

export const CaseStudy = ({
  title,
  summary,
  industry,
  timeline,
  role,
  challenge,
  solution,
  results,
  focus,
  metrics,
}: Props) => (
  <section className="my-24">
    <motion.div
      className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 mb-10"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <p className="text-sm uppercase tracking-[0.3em] text-secondary mb-3">{industry}</p>
      <h2 className="text-4xl font-heading text-white mb-4">{title}</h2>
      <p className="text-text-light max-w-3xl">{summary}</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <p className="text-sm uppercase tracking-[0.3em] text-secondary">Role</p>
          <p className="mt-2 text-text-light">{role}</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <p className="text-sm uppercase tracking-[0.3em] text-secondary">Timeline</p>
          <p className="mt-2 text-text-light">{timeline}</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <p className="text-sm uppercase tracking-[0.3em] text-secondary">Outcome</p>
          <p className="mt-2 text-text-light">{results[0]}</p>
        </div>
      </div>
    </motion.div>

    <div className="grid gap-8 lg:grid-cols-2">
      <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 transition-transform transform hover:-translate-y-1 hover:shadow-xl hover:shadow-secondary/20">
        <h3 className="text-2xl font-heading text-secondary mb-4">Challenge</h3>
        <p className="text-text-light">{challenge}</p>
      </div>
      <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 transition-transform transform hover:-translate-y-1 hover:shadow-xl hover:shadow-secondary/20">
        <h3 className="text-2xl font-heading text-secondary mb-4">Solution</h3>
        <p className="text-text-light">{solution}</p>
      </div>
    </div>

    <div className="mt-12 grid gap-6 md:grid-cols-3">
      {focus.map((item) => (
        <div
          key={item}
          className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 transition-transform transform hover:-translate-y-2 hover:shadow-xl hover:shadow-secondary/25"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-secondary mb-3">Tech focus</p>
          <p className="text-white">{item}</p>
        </div>
      ))}
    </div>

    <div className="mt-12">
      <h3 className="text-2xl font-heading text-secondary mb-6">Impact</h3>
      <div className="grid gap-4 md:grid-cols-3">
        {metrics.map((item) => (
          <div key={item} className="rounded-3xl border border-white/10 bg-white/5 p-6 transition-transform transform hover:-translate-y-1 hover:shadow-xl hover:shadow-secondary/20">
            <p className="text-text-light">{item}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
