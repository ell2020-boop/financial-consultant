import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { PageRoute } from './data/teoarisData';
import { ScrollProgressBar } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BuiltByBadge } from './components/BuiltByBadge';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { ContactPage } from './pages/ContactPage';

function normalizePath(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/about-us') return '/about-us';
  if (clean === '/case-studies' || clean === '/portfolio') return '/case-studies';
  if (clean === '/services') return '/services';
  if (clean === '/contact-us') return '/contact-us';
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    normalizePath(window.location.pathname)
  );

  const navigate = useCallback((nextRoute: PageRoute) => {
    setRoute(nextRoute);
    if (window.location.pathname !== nextRoute) {
      window.history.pushState({}, '', nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const renderPage = () => {
    switch (route) {
      case '/about-us':
        return <AboutPage onNavigate={navigate} />;
      case '/case-studies':
        return <CaseStudiesPage onNavigate={navigate} />;
      case '/services':
        return <ServicesPage onNavigate={navigate} />;
      case '/contact-us':
        return <ContactPage />;
      case '/':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F6F2EA] text-[#14120F]">
        <ScrollProgressBar />
        <Navbar currentRoute={route} onNavigate={navigate} />

        {/* Main Content offset for fixed adaptive header */}
        <main className="flex-1 pt-[74px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={route}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigate} />
        <BuiltByBadge />
      </div>
    </MotionConfig>
  );
}
