import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';

const LINKEDIN_URL = 'https://linkedin.com/in/thrinath-m-932ba7238/';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (!sent) return;

    setShowToast(true);

    const timer = setTimeout(() => {
      router.push('/');
    }, 4500);

    return () => clearTimeout(timer);
  }, [sent, router]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Placeholder: normally you'd send to an API or Netlify function
    setSent(true);
  };

  return (
    <main className="font-body bg-background text-text-light min-h-screen flex items-center justify-center p-4 sm:p-8">
      <AnimatePresence>
        {showToast && (
          <motion.div
            className="fixed top-4 left-4 right-4 sm:top-6 sm:left-1/2 sm:-translate-x-1/2 z-50 bg-secondary text-black px-4 sm:px-6 py-3 sm:py-4 rounded-full shadow-lg shadow-secondary/20 flex items-center gap-2 sm:gap-3 text-sm sm:text-base"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <span className="text-lg sm:text-xl">✓</span>
            <span className="font-semibold">Message sent successfully!</span>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 sm:p-10 w-full max-w-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <button
          type="button"
          onClick={() => router.push('/')}
          className="absolute right-4 top-4 rounded-full border border-gray-700 bg-black/60 px-3 py-2 text-sm text-text-light transition hover:bg-white/10"
          aria-label="Close contact form and go home"
        >
          ×
        </button>

        {sent ? (
          <div className="space-y-6 text-center">
            <h2 className="text-2xl font-heading text-white">Thank you! I’ll be in touch soon.</h2>
            <p className="text-text-light">
              Your message has been received. You will be redirected to the homepage shortly.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => router.push('/')}
                className="rounded-full bg-secondary text-black px-6 py-3 font-semibold transition hover:bg-white"
              >
                Back to Home
              </button>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-secondary px-6 py-3 text-secondary transition hover:bg-white/10"
              >
                View LinkedIn
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-3xl font-heading text-white text-center mb-6">Let’s talk</h2>
            <input
              required
              name="name"
              placeholder="Your name"
              className="w-full p-3 bg-[#0d111c] text-text-light border border-gray-700 rounded focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/40"
            />
            <input
              required
              type="email"
              name="email"
              placeholder="Your email"
              className="w-full p-3 bg-[#0d111c] text-text-light border border-gray-700 rounded focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/40"
            />
            <textarea
              required
              name="message"
              placeholder="Your message"
              rows={4}
              className="w-full p-3 bg-[#0d111c] text-text-light border border-gray-700 rounded resize-none focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/40"
            />
            <div className="flex flex-col gap-4 sm:flex-row">
              <button
                type="submit"
                className="flex-1 bg-secondary text-black font-accent py-3 rounded-full transition hover:bg-white"
              >
                Send Message
              </button>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center rounded-full border border-secondary text-secondary py-3 transition hover:bg-white/10"
              >
                View LinkedIn
              </a>
            </div>
          </form>
        )}
      </motion.div>
    </main>
  );
}
