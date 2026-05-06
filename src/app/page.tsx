'use client';

import { useEffect, useState, useCallback, Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RouterProvider } from '@/lib/router';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { CookieBanner } from '@/components/layout/CookieBanner';
import HomePage from '@/components/pages/HomePage';
import ServicesPage from '@/components/pages/ServicesPage';
import ServiceDetailPage from '@/components/pages/ServiceDetailPage';
import MethodologyPage from '@/components/pages/MethodologyPage';
import InternationalPage from '@/components/pages/InternationalPage';
import CaseStudiesPage from '@/components/pages/CaseStudiesPage';
import OffersPage from '@/components/pages/OffersPage';
import AboutPage from '@/components/pages/AboutPage';
import BlogPage from '@/components/pages/BlogPage';
import BlogArticlePage from '@/components/pages/BlogArticlePage';
import ContactPage from '@/components/pages/ContactPage';
import AdminLoginPage from '@/components/pages/AdminLoginPage';
import AdminDashboard from '@/components/pages/AdminDashboard';
import LegalPages from '@/components/pages/LegalPages';

function PageRouter() {
  const [currentPath, setCurrentPath] = useState('');
  const [isAdminPage, setIsAdminPage] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || '';
      setCurrentPath(hash);
      setIsAdminPage(hash === 'admin' || hash === 'admin-login');
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Scroll to top on navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPath]);

  const renderPage = useCallback(() => {
    const path = currentPath;

    // Root / Homepage
    if (path === '' || path === '/') {
      return <HomePage />;
    }

    // Services overview
    if (path === 'services') {
      return <ServicesPage />;
    }

    // Service detail pages
    if (path.startsWith('services/')) {
      const slug = path.replace('services/', '');
      return <ServiceDetailPage slug={slug} />;
    }

    // Methodology
    if (path === 'methode') {
      return <MethodologyPage />;
    }

    // International
    if (path === 'international') {
      return <InternationalPage />;
    }

    // Case Studies
    if (path === 'etudes-de-cas') {
      return <CaseStudiesPage />;
    }

    // Offers
    if (path === 'offres') {
      return <OffersPage />;
    }

    // About
    if (path === 'a-propos') {
      return <AboutPage />;
    }

    // Blog
    if (path === 'blog') {
      return <BlogPage />;
    }

    // Blog article
    if (path.startsWith('blog/')) {
      const slug = path.replace('blog/', '');
      return <BlogArticlePage slug={slug} />;
    }

    // Contact
    if (path === 'contact') {
      return <ContactPage />;
    }

    // Admin
    if (path === 'admin') {
      return <AdminDashboard />;
    }

    if (path === 'admin-login') {
      return <AdminLoginPage />;
    }

    // Legal pages
    if (path === 'mentions-legales' || path === 'politique-confidentialite' || path === 'conditions-utilisation' || path === 'politique-cookies') {
      return <LegalPages slug={path} />;
    }

    // 404 - redirect to home
    return <HomePage />;
  }, [currentPath]);

  return (
    <>
      {!isAdminPage && <Navigation />}
      <AnimatePresence mode="wait">
        <motion.main
          key={currentPath}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className={isAdminPage ? 'min-h-screen' : 'min-h-screen flex-1'}
        >
          {renderPage()}
        </motion.main>
      </AnimatePresence>
      {!isAdminPage && <Footer />}
      {!isAdminPage && <CookieBanner />}
    </>
  );
}

function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-ivory">
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-6 border-2 border-gold rounded-full border-t-transparent animate-spin" />
        <p className="text-charcoal font-serif text-xl">OPTIMISE Strategy</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <RouterProvider>
        <div className="min-h-screen flex flex-col">
          <PageRouter />
        </div>
      </RouterProvider>
    </Suspense>
  );
}
