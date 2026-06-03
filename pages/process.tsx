import Layout from '@/components/Layout';
import { motion } from 'framer-motion';

const steps = [
  { title: 'Discover', description: 'Deep research, persona building, and problem definition.', icon: '🔍' },
  { title: 'Define', description: 'Information architecture, wireframes, and user flows.', icon: '🗂️' },
  { title: 'Design', description: 'High‑fidelity UI, motion design, and brand refinement.', icon: '🎨' },
  { title: 'Develop', description: 'Pixel‑perfect code, performance optimisation, and SEO.', icon: '💻' },
  { title: 'Iterate', description: 'User testing, analytics, and continuous improvement.', icon: '🔁' },
];

export default function Process() {
  return (
    <Layout>
      <main className="font-body bg-background text-text-light min-h-screen py-16 sm:py-20 px-4 sm:px-6">
        <h1 className="text-4xl sm:text-5xl font-heading font-semibold text-white text-center mb-8 sm:mb-12 drop-shadow-[0_8px_24px_rgba(0,0,0,0.6)]">My Process</h1>
        <section className="container mx-auto grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 xl:grid-cols-5">
          {steps.map((s) => (
            <motion.div
              key={s.title}
              className="p-6 rounded-3xl border border-white/20 bg-white/8 backdrop-blur-sm text-center transition-transform transform hover:-translate-y-2 hover:scale-[1.01] hover:shadow-2xl hover:shadow-secondary/24 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary/30"
              whileHover={{ y: -5 }}
            >
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="text-2xl font-heading text-white mb-2">{s.title}</h3>
              <p className="text-sm text-text-light">{s.description}</p>
            </motion.div>
          ))}
        </section>
      </main>
    </Layout>
  );
}
