import type { ReactNode } from 'react';
import { SpotlightBackground } from '../animations/SpotlightBackground';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

interface LayoutProps {
  children: ReactNode;
  topBanner?: ReactNode;
}

export function Layout({ children, topBanner }: LayoutProps) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-xl focus:bg-[#8B5CF6] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F5F5F5]"
      >
        Skip to main content
      </a>
      <SpotlightBackground />
      {topBanner}
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
