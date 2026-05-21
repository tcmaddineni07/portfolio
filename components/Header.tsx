import Link from 'next/link';
import { motion } from 'framer-motion';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/case-studies', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/process', label: 'Process' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-background bg-opacity-80 backdrop-blur-md z-50">
      <nav className="container mx-auto flex items-center justify-between py-4 px-6">
        <div className="text-2xl font-heading text-primary">Thrinath M.</div>
        <ul className="flex space-x-6">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="text-text-light transition hover:text-secondary focus-visible:text-secondary">
                <motion.span whileHover={{ y: -2 }}>
                  {item.label}
                </motion.span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
