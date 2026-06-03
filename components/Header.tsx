import { useState } from 'react';
import Link from 'next/link';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/case-studies', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/process', label: 'Process' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-background bg-opacity-90 backdrop-blur-md z-50">
      <nav role="navigation" className="relative container mx-auto flex items-center justify-between py-4 px-4 sm:px-6">
        <div className="text-lg sm:text-2xl font-heading font-semibold text-white drop-shadow-[0_1px_8px_rgba(255,255,255,0.18)] truncate">Thrinath Maddineni</div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span className="text-2xl">{menuOpen ? '✕' : '☰'}</span>
          </button>
          <ul className="hidden md:flex space-x-4 lg:space-x-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm lg:text-base text-text-light transition hover:text-secondary focus-visible:text-secondary">
                  <span className="inline-block" style={{ transform: 'translateY(0)' }} onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')} onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {menuOpen && (
          <div className="absolute inset-x-0 top-full bg-background border-t border-white/10 backdrop-blur-md py-4 md:hidden">
            <ul className="space-y-2 px-4">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-2xl px-4 py-3 text-sm font-medium text-text-light transition hover:bg-white/10 hover:text-secondary"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
