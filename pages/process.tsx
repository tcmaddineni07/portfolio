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
      <main className="font-body bg-background text-text-light min-h-screen py-20">
        <h1 className="text-5xl font-heading text-primary text-center mb-12">My Process</h1>
        <section className="container mx-auto grid md:grid-cols-5 gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              className="p-6 bg-gray-900 rounded-xl text-center hover:shadow-xl transition"
              whileHover={{ y: -5 }}
            >
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="text-2xl font-heading text-primary mb-2">{s.title}</h3>
              <p className="text-sm text-text-light">{s.description}</p>
            </motion.div>
          ))}
        </section>
      </main>
    </Layout>
  );
}
