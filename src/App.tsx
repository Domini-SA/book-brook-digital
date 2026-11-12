import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useEffect } from 'react';

import { AccessPage } from '@/features/access/AccessPage';
import { CheckoutPage } from '@/features/checkout/CheckoutPage';
import { HomePage } from '@/features/home/HomePage';
import { LegalPage } from '@/features/legal/LegalPage';
import { NotFoundPage } from '@/features/not-found/NotFoundPage';
import { ThanksPage } from '@/features/thanks/ThanksPage';
import { BRAND, legal, nav, PRODUCT } from '@/shared/content';
import { pageVariants } from '@/shared/motion/tokens';
import { useLocation } from '@/shared/router';
import { Footer } from '@/shell/Footer';
import { Nav } from '@/shell/Nav';

const TITLES: Record<string, string> = {
  '/': `${PRODUCT} · ${BRAND}`,
  '/checkout': `Checkout · ${BRAND}`,
  '/thanks': `Thank you · ${BRAND}`,
  '/access': `Your library · ${BRAND}`,
};

const titleFor = (path: string) => TITLES[path] ?? (legal[path] ? `${legal[path].title} · ${BRAND}` : undefined);

function pageFor(path: string, href: string) {
  if (path === '/') return <HomePage />;
  if (path === '/checkout') return <CheckoutPage />;
  if (path === '/thanks') return <ThanksPage />;
  if (path === '/access') return <AccessPage key={href} />;
  if (legal[path]) return <LegalPage path={path} />;
  return <NotFoundPage />;
}

export function App() {
  const { path, href } = useLocation();
  // O checkout é uma tela de foco (06): sem nav nem rodapé; a marca e "Back to the sentence" ficam no resumo.
  const focus = path === '/checkout';

  useEffect(() => {
    const title = titleFor(path);
    document.title = title ?? `Page not found · ${BRAND}`;
    // O status HTTP 404 real fica no nginx; aqui só evita indexar a página.
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!title) {
      robots ??= Object.assign(document.createElement('meta'), { name: 'robots' });
      robots.content = 'noindex';
      document.head.append(robots);
    } else robots?.remove();
    // Âncora vinda de outra página (/#faq): rola até a seção depois que a home entra.
    if (path === '/' && window.location.hash) {
      const id = window.location.hash.slice(1);
      const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 320);
      return () => window.clearTimeout(t);
    }
  }, [path]);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-primary focus:px-4 focus:py-3 focus:font-semibold focus:text-on-primary"
      >
        {nav.skip}
      </a>
      {!focus && <Nav />}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={path} variants={pageVariants} initial="hidden" animate="shown" exit="exit">
          {pageFor(path, href)}
          {!focus && <Footer />}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}
