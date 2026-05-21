import type { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen text-text-light">
      <Header />
      <main className="flex-1 pt-20 container mx-auto px-6">{children}</main>
      <Footer />
    </div>
  );
}
