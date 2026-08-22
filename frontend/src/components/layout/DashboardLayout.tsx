import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { AppSidebar } from './AppSidebar';
import { MobileSidebar } from './MobileSidebar';
import { Header } from './Header';
import { Footer } from './Footer';
import { PageTransition } from '@/components/ui/PageTransition';
import { AnimatedBackground } from '@/components/ui/AnimatedBackground';

export const DashboardLayout: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  return (
    <AnimatedBackground variant="dashboard" className="min-h-screen">
      <div className="flex min-h-screen transition-colors duration-200">
        <AppSidebar />
        <MobileSidebar isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

        <div className="flex-1 flex flex-col min-w-0">
          <Header onOpenMobileMenu={() => setMobileMenuOpen(true)} />
          <main className="flex-1 p-4 md:p-8 overflow-y-auto">
            <PageTransition>
              <Outlet />
            </PageTransition>
          </main>
          <Footer />
        </div>
      </div>
    </AnimatedBackground>
  );
};
