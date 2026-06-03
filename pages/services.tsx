import Layout from '@/components/Layout';
import { motion } from 'framer-motion';

const services = [
  {
    title: 'Brand Identity & Strategy',
    description: 'Craft a visual language that positions premium brands as market leaders.',
    icon: '🖋️',
  },
  {
    title: 'Custom Websites & Apps',
    description: 'Full‑stack, performance‑focused digital products that convert.',
    icon: '💻',
  },
  {
    title: 'Motion & Interaction Design',
    description: 'Cinematic scroll, micro‑animations, and immersive storytelling.',
    icon: '🎬',
  },
];

export default function Services() {
  return (
    <Layout>
      <main className="font-body bg-background text-text-light min-h-screen py-20 px-4 sm:px-6">
        <h1 className="text-4xl sm:text-5xl font-heading font-semibold text-white text-center mb-12 drop-shadow-[0_8px_24px_rgba(0,0,0,0.6)]">Services</h1>
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 container mx-auto">
          {services.map((s) => (
            <motion.div
              key={s.title}
              className="p-8 rounded-3xl border border-white/15 bg-white/10 backdrop-blur-sm text-center transition-transform transform hover:-translate-y-2 hover:scale-[1.01] hover:shadow-2xl hover:shadow-secondary/20"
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
