import { useEffect, useState, useCallback, Suspense, lazy } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RouterProvider, useRouter } from '@/lib/router';
import { SearchProvider } from '@/components/layout/SearchOverlay';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { CookieBanner } from '@/components/layout/CookieBanner';
import { StickyMobileCTA } from '@/components/layout/StickyMobileCTA';
import { BackToTop } from '@/components/layout/BackToTop';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { ReadingProgress } from '@/components/layout/ReadingProgress';
import { FloatingContact } from '@/components/layout/FloatingContact';
import NewsletterPopup from '@/components/layout/NewsletterPopup';
import SectionProgress from '@/components/layout/SectionProgress';
import { ToastProvider } from '@/components/ui/ToastProvider';
import { PageSkeleton } from '@/components/luxury/PageSkeleton';
import { ThemeProvider } from 'next-themes';

const HomePage = lazy(() => import('@/components/home'));
const ServicesPage = lazy(() => import('@/components/pages/ServicesPage'));
const ServiceDetailPage = lazy(() => import('@/components/pages/ServiceDetailPage'));
const MethodologyPage = lazy(() => import('@/components/pages/MethodologyPage'));
const InternationalPage = lazy(() => import('@/components/pages/InternationalPage'));
const CaseStudiesPage = lazy(() => import('@/components/pages/CaseStudiesPage'));
const OffersPage = lazy(() => import('@/components/pages/OffersPage'));
const AboutPage = lazy(() => import('@/components/pages/AboutPage'));
const BlogPage = lazy(() => import('@/components/pages/BlogPage'));
const BlogArticlePage = lazy(() => import('@/components/pages/BlogArticlePage'));
const ContactPage = lazy(() => import('@/components/pages/ContactPage'));
const AdminLoginPage = lazy(() => import('@/components/pages/AdminLoginPage'));
const AdminDashboard = lazy(() => import('@/components/pages/AdminDashboard'));
const LegalPages = lazy(() => import('@/components/pages/LegalPages'));
const NotFoundPage = lazy(() => import('@/components/pages/NotFoundPage'));

const PAGE_TITLES: Record<string, string> = {
  '': 'OPTIMISE Strategy — Architectures Juridiques & Fiscales Sur Mesure',
  '/': 'OPTIMISE Strategy — Architectures Juridiques & Fiscales Sur Mesure',
  'services': 'Services — OPTIMISE Strategy',
  'methode': 'Notre Méthode — OPTIMISE Strategy',
  'international': 'Déploiement International — OPTIMISE Strategy',
  'etudes-de-cas': 'Études de Cas — OPTIMISE Strategy',
  'offres': 'Nos Offres — OPTIMISE Strategy',
  'a-propos': 'À Propos — OPTIMISE Strategy',
  'blog': 'Actualités — OPTIMISE Strategy',
  'contact': 'Contact — OPTIMISE Strategy',
  'mentions-legales': 'Mentions Légales — OPTIMISE Strategy',
  'politique-confidentialite': 'Politique de Confidentialité — OPTIMISE Strategy',
  'conditions-utilisation': "Conditions d'Utilisation — OPTIMISE Strategy",
  'politique-cookies': 'Politique de Cookies — OPTIMISE Strategy',
  'admin': 'Administration — OPTIMISE Strategy',
  'admin-login': 'Connexion Administration — OPTIMISE Strategy',
};

function PageRouter() {
  const { currentPath } = useRouter();
  const isAdminPage = currentPath === 'admin' || currentPath === 'admin-login';

  useEffect(() => {
    const title = PAGE_TITLES[currentPath]
      ?? (currentPath.startsWith('services/') ? 'Service — OPTIMISE Strategy'
        : currentPath.startsWith('blog/') ? 'Article — OPTIMISE Strategy'
        : 'OPTIMISE Strategy');
    document.title = title;
  }, [currentPath]);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const renderPage = useCallback(() => {
    const path = currentPath;

    if (path === '' || path === '/') {
      return <HomePage />;
    }
    if (path === 'services') {
      return <ServicesPage />;
    }
    if (path.startsWith('services/')) {
      const slug = path.replace('services/', '');
      return <ServiceDetailPage slug={slug} />;
    }
    if (path === 'methode') {
      return <MethodologyPage />;
    }
    if (path === 'international') {
      return <InternationalPage />;
    }
    if (path === 'etudes-de-cas') {
      return <CaseStudiesPage />;
    }
    if (path === 'offres') {
      return <OffersPage />;
    }
    if (path === 'a-propos') {
      return <AboutPage />;
    }
    if (path === 'blog') {
      return <BlogPage />;
    }
    if (path.startsWith('blog/')) {
      const slug = path.replace('blog/', '');
      return <BlogArticlePage slug={slug} />;
    }
    if (path === 'contact') {
      return <ContactPage />;
    }
    if (path === 'admin') {
      return <AdminDashboard />;
    }
    if (path === 'admin-login') {
      return <AdminLoginPage />;
    }
    if (
      path === 'mentions-legales' ||
      path === 'politique-confidentialite' ||
      path === 'conditions-utilisation' ||
      path === 'politique-cookies'
    ) {
      return <LegalPages slug={path} />;
    }
    return <NotFoundPage />;
  }, [currentPath]);

  return (
    <>
      {!isAdminPage && <ScrollProgress />}
      {currentPath === '' && <SectionProgress />}
      {currentPath.startsWith('blog/') && <ReadingProgress />}
      {!isAdminPage && <Navigation />}
      <ToastProvider />
      <AnimatePresence mode="wait">
        <motion.main
          key={currentPath}
          initial={{ opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: prefersReducedMotion ? 1 : 0, y: prefersReducedMotion ? 0 : -8 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
          className={isAdminPage ? 'min-h-screen relative' : 'min-h-screen flex-1 relative'}
        >
          <Suspense fallback={<PageSkeleton />}>
            {renderPage()}
          </Suspense>
        </motion.main>
      </AnimatePresence>
      {!isAdminPage && <Footer />}
      {!isAdminPage && <StickyMobileCTA />}
      {!isAdminPage && <BackToTop />}
      {!isAdminPage && <CookieBanner />}
      {!isAdminPage && <FloatingContact />}
      {!isAdminPage && <NewsletterPopup />}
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
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
    >
      <Suspense fallback={<LoadingScreen />}>
        <RouterProvider>
          <SearchProvider>
            <div className="min-h-screen flex flex-col">
              <PageRouter />
            </div>
          </SearchProvider>
        </RouterProvider>
      </Suspense>
    </ThemeProvider>
  );
}
