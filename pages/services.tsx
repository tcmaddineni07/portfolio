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
      <main className="font-body bg-background text-text-light min-h-screen py-20">
        <h1 className="text-5xl font-heading text-primary text-center mb-12">Services</h1>
        <section className="grid md:grid-cols-3 gap-8 container mx-auto">
          {services.map((s) => (
            <motion.div
              key={s.title}
              className="p-8 bg-gray-900 rounded-xl text-center hover:shadow-xl transition"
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
