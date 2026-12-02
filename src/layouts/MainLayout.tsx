import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AdSlotFooter, AdSlotHeader, AdsterraSocialBar } from '../components/ads';
import { Footer } from '../components/navigation/Footer';
import { Navbar } from '../components/navigation/Navbar';
import { OfflineIndicator } from '../components/pwa/OfflineIndicator';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white text-[#19283B]">
      <Navbar />
      <main className="flex-1">
        <AdSlotHeader />
        {children}
      </main>
      <AdSlotFooter />
      <Footer />
      <OfflineIndicator />
      <AdsterraSocialBar />
    </div>
  );
};
