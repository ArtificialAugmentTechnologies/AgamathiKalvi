import { motion } from 'framer-motion';
import { Suspense, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet, useLocation } from 'react-router-dom';
import { FloatingActions } from './FloatingActions';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export function SiteLayout() {
  const { t } = useTranslation();
  const { pathname, hash } = useLocation();
  useScrollToTopOnNavigate(pathname, hash);

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="fixed top-2 left-2 z-[60] -translate-y-20 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform focus:translate-y-0"
      >
        {t('common.skipToContent')}
      </a>
      <div className="contents print:hidden">
        <Navbar />
      </div>
      {/* Enter-only transition keeps route changes snappy; MotionConfig disables it for reduced motion. */}
      <motion.main
        id="main"
        key={pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1"
      >
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </motion.main>
      <div className="contents print:hidden">
        <Footer />
      </div>
      {/* Spacer so the mobile booking bar never covers the footer. */}
      <div className="h-[4.75rem] bg-ink lg:hidden print:hidden" aria-hidden />
      <div className="print:hidden">
        <FloatingActions />
      </div>
    </div>
  );
}

function PageFallback() {
  return (
    <div className="container-page grid min-h-[60vh] place-items-center" aria-busy>
      <span className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
    </div>
  );
}

function useScrollToTopOnNavigate(pathname: string, hash: string) {
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    // Links like /careers#engineering-courses: wait for the (lazy) page to render the target.
    let tries = 0;
    const timer = window.setInterval(() => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target || ++tries > 40) {
        window.clearInterval(timer);
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
    return () => window.clearInterval(timer);
  }, [pathname, hash]);

  // Clicking a link to the page you are already on (navbar, logo, footer…) goes back to its top.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      // Router links cancel the default click, so `defaultPrevented` is not checked here.
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as Element | null)?.closest?.('a[href]');
      if (!(link instanceof HTMLAnchorElement) || link.target === '_blank') return;
      if (link.origin !== window.location.origin || link.hash) return;
      if (link.pathname === window.location.pathname) {
        const start = window.scrollY;
        window.scrollTo({ top: 0, behavior: 'smooth' });
        // Some browsers skip smooth scrolling on busy pages; jump if it never started.
        window.setTimeout(() => {
          if (window.scrollY === start) window.scrollTo({ top: 0, behavior: 'instant' });
        }, 400);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}
